import { View, Text, Image, Dimensions, TouchableOpacity, } from 'react-native'
import React from 'react'
import Colors from '../../constants/Colors'
import { useRouter } from 'expo-router'
import MarkFav from '../../components/MarkFav'

const screenWidth = Dimensions.get('window').width

export default function PetListItem({ pet }) {
  const router = useRouter();
  return (
    <TouchableOpacity
      onPress={() => router.push({
        pathname:'/pet-details',
        params: pet
    
    })} 
      style={{
        width: screenWidth / 2 - 30, 
        height: 230,
        backgroundColor: '#fff',
        borderRadius: 15,
        padding: 10,
        marginTop:5
      }}
    >
      <View style={{
        position:'absolute',
        zIndex:10,
         right:10,
          top:10

    }}>
      <MarkFav pet={pet} color={'white'} />
    </View>
      <Image
  source={
    pet?.image_url
      ? { uri: pet.image_url }
      : require('../../assets/images/placeholder.png')
  }
  style={{
    width: '100%',
    height: 150,
    borderRadius: 12
  }}
/>

      <View style={{ marginTop: 10 }}>
        <Text style={{ fontSize: 16, fontWeight: '600' }} numberOfLines={1}>
          {pet.name}
        </Text>
<View style={{
  display:'flex',
  flexDirection:'row',
  alignItems:'center',
  justifyContent:'space-between',

}}>
        <Text style={{ fontSize: 13, color: '#666' }} numberOfLines={1}>
  {pet.category === 'Birds' ? pet.species : pet.breed}
</Text>

<Text style={{
  fontFamily: 'Poppins-Medium',
  color:Colors.PRIMARY,
  paddingHorizontal:7,
  borderRadius:10,
  fontSize:13,
  backgroundColor:Colors.LIGHT_PRIMARY
}}>{pet.age} YRS</Text>
</View>

      </View>
    </TouchableOpacity>
  )
}
