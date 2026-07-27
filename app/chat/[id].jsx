import { View, TouchableOpacity, Image, StyleSheet } from 'react-native'
import React, { useEffect, useState, useCallback } from 'react'
import { useLocalSearchParams, useRouter, Stack } from 'expo-router'
import { supabase } from '../../config/supabase'
import { useUser } from '@clerk/clerk-expo'
import { Ionicons } from '@expo/vector-icons'
import { GiftedChat, Actions, Send } from 'react-native-gifted-chat'
import * as ImagePicker from 'expo-image-picker'
import { decode } from 'base64-arraybuffer'

export default function ChatScreen() {
  const { id, name } = useLocalSearchParams()
  const router = useRouter()
  const { user } = useUser()
  const [messages, setMessages] = useState([])
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (!id) return
    fetchMessages()

    const channel = supabase
      .channel(`chat-${id}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `chat_id=eq.${id}` }, 
      (payload) => {
        const msg = payload.new
        setMessages(prev => GiftedChat.append(prev, [{
          _id: msg.id,
          text: msg.text,
          image: msg.image_url, // Handle incoming images
          createdAt: new Date(msg.created_at),
          user: { _id: msg.user_email, name: msg.user_name, avatar: msg.user_avatar }
        }]))
      }).subscribe()

    return () => { supabase.removeChannel(channel) }
  }, [id])

  const fetchMessages = async () => {
    const { data } = await supabase.from('messages').select('*').eq('chat_id', id).order('created_at', { ascending: false })
    if (data) {
      setMessages(data.map(item => ({
        _id: item.id,
        text: item.text,
        image: item.image_url,
        createdAt: new Date(item.created_at),
        user: { _id: item.user_email, name: item.user_name, avatar: item.user_avatar }
      })))
    }
  }

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      base64: true,
      quality: 0.5,
    })

    if (!result.canceled) {
      uploadImage(result.assets[0])
    }
  }

  const uploadImage = async (asset) => {
    setUploading(true)
    const fileName = `${Date.now()}.jpg`
    const filePath = `chat_images/${fileName}`

    // Upload to Supabase Storage (Bucket name: 'chat-images')
    const { data, error } = await supabase.storage
      .from('chat-images')
      .upload(filePath, decode(asset.base64), { contentType: 'image/jpeg' })

    if (data) {
      const { data: { publicUrl } } = supabase.storage.from('chat-images').getPublicUrl(filePath)
      onSend([{ image: publicUrl, text: '' }]) // Send the image URL as a message
    }
    setUploading(false)
  }

  const onSend = useCallback(async (newMessages = []) => {
    const message = newMessages[0]
    const { error } = await supabase.from('messages').insert([{
      chat_id: id,
      text: message.text || '',
      image_url: message.image || null,
      user_email: user?.primaryEmailAddress?.emailAddress,
      user_name: user?.fullName,
      user_avatar: user?.imageUrl
    }])
  }, [id, user])

  // Custom "+" button for image upload
  const renderActions = () => (
  <TouchableOpacity
    onPress={pickImage}
    style={{ marginLeft: 10, marginBottom: 5 }}
  >
    <Ionicons name="add-circle" size={30} color="#007AFF" />
  </TouchableOpacity>
)

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <Stack.Screen
        options={{
          headerTitle: name || "Pet Owner",
          headerTitleAlign: 'center',
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => router.back()} 
              style={{ paddingLeft:10}}
            >
              <Ionicons name="chevron-back" size={28} color="#007AFF" />
            </TouchableOpacity>
          ),
        }}
      />

      <GiftedChat
        messages={messages}
        onSend={onSend}
        user={{ _id: user?.primaryEmailAddress?.emailAddress }}
        renderActions={renderActions}
        alwaysShowSend
        scrollToBottom
      />
    </View>
  )
}