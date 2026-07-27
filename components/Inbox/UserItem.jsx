import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Colors from '../../constants/Colors'
import { useRouter } from 'expo-router'

export default function UserItem({ userInfo }) {

  const router = useRouter();

  return (
    <TouchableOpacity 
      onPress={() =>
        router.push(`/chat/${userInfo.docId}?name=${userInfo.name}`)
      }
      style={{
        flexDirection: 'row',
        gap: 15,
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 10,
        borderRadius: 15,
        elevation: 1
      }}
    >

      <Image 
        source={{ uri: userInfo?.userImage }} 
        style={{
          width: 50,
          height: 50,
          borderRadius: 25,
          backgroundColor: Colors.GRAY
        }} 
      />

      <View style={{ flex: 1 }}>
        <Text style={{
          fontFamily: 'poppins-bold',
          fontSize: 18
        }}>
          {userInfo?.name}
        </Text>

        <Text 
          numberOfLines={1} 
          style={{
            fontFamily: 'poppins',
            color: Colors.GRAY,
            fontSize: 14
          }}
        >
          {userInfo?.lastMessage || "Tap to start chatting"}
        </Text>
      </View>

      <Text style={{
        fontFamily: 'poppins',
        fontSize: 12,
        color: Colors.PRIMARY
      }}>
        {userInfo?.petName}
      </Text>

    </TouchableOpacity>
  )
}