import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import Colors from '../../constants/Colors'
import AntDesign from '@expo/vector-icons/AntDesign';

export default function OwnerInfo({ pet, onSendPress }) {

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row', gap: 20 }}>
        <Image
          source={{ uri: pet?.userImage }}
          style={{ width: 70, height: 70, borderRadius: 99 }}
        />

        <View>
          <Text style={{ fontFamily: 'poppins-bold', fontSize: 17 }}>
            {pet?.userName}
          </Text>

          <Text style={{ fontFamily: 'poppins-regular', color: Colors.GRAY }}>
            Pet Owner
          </Text>
        </View>
      </View>

      <TouchableOpacity onPress={onSendPress}>
        <AntDesign name="send" size={24} color={Colors.PRIMARY} />
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 15,
    padding: 10,
    borderColor: Colors.PRIMARY,
    backgroundColor: Colors.WHITE,
    justifyContent: 'space-between',
  }
})