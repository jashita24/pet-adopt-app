import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import Colors from '../../constants/Colors'
import MarkFav from '../MarkFav';

export default function PetInfo({ pet }) {

  const router = useRouter();

  return (
    <View>

      {/* Image Section */}
      <View>
        <Image
          source={{ uri: pet?.image_url }}
          style={{
            width: '100%',
            height: 400,
            resizeMode: 'cover',
          }}
        />

        {/* 🔥 Back Arrow */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            position: 'absolute',
            top: 50,
            left: 20,
            zIndex: 10,
          }}
        >
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
      </View>

      {/* Name + Address Section */}
      <View
        style={{
          padding: 10,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}
      >
        <View>
          <Text
            style={{
              fontSize: 26,
              fontWeight: '700',
              lineHeight: 28,
              paddingVertical: 0,
              marginBottom: 2,
              includeFontPadding: false,
            }}
          >
            {pet?.name}
          </Text>

          <Text
            style={{
              fontSize: 15,
              lineHeight: 18,
              color: Colors.BLACK,
              paddingVertical: 0,
              marginTop: 0,
              includeFontPadding: false,
            }}
          >
            {pet?.address}
          </Text>
        </View>

        <MarkFav pet={pet} />
      </View>

    </View>
  )
}
