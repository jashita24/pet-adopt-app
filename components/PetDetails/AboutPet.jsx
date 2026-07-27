import { View, Text, Pressable } from 'react-native'
import React, { useState } from 'react'
import Colors from '../../constants/Colors';

export default function AboutPet({ pet }) {
  const [readMore, setReadMore] = useState(true);

  return (
    <View style={{ padding: 10 }}>
      <Text style={{
        fontSize: 18,
        fontWeight: 'bold'
      }}>
        About {pet?.name}
      </Text>

      <Text
        numberOfLines={readMore ? 3 : undefined}
        style={{
          fontFamily: 'Poppins-Regular',
          fontSize: 14,
          color: '#000',
          marginTop:0
        }}
      >
        {pet?.about}
      </Text>

      <Pressable onPress={() => setReadMore(!readMore)}>
        <Text style={{ color: Colors.PRIMARY, marginTop: 4 }}>
          {readMore ? 'Read More' : 'Read Less'}
        </Text>
      </Pressable>
    </View>
  )
}
