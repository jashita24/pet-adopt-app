import { View, Text, TouchableOpacity, TextInput, StyleSheet } from 'react-native'

import Header from '../../components/Home/Header'
import Slider from '../../components/Home/Slider'
import PetListByCategory from '../../components/Home/PetListByCategory'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Colors from '../../constants/Colors'
import { Link } from 'expo-router'
import React, { useState } from 'react'


export default function Home() {
  const [searchText, setSearchText] = useState("");
  return (
    <View style={styles.container}>

      {/* Scroll Content */}
      <View style={{flex:1, padding:20, marginTop:40}}>
        
        <Header />

        {/* 🔍 Search Bar */}
      <View style={styles.searchContainer}>

<TextInput
  placeholder="Search pets, breeds..."
  value={searchText}
  onChangeText={(value)=>setSearchText(value)}
  style={styles.searchInput}
/>

<MaterialIcons name="search" size={24} color="#555" />

</View>

        <Slider />
        <PetListByCategory searchText={searchText} />

      </View>

      {/* Bottom Button */}
      <View style={styles.bottomContainer}>
        <Link href="add-new-pet/" asChild>
          <TouchableOpacity style={styles.addNewPetContainer}>
            <MaterialIcons name="pets" size={24} color="black" />
            <Text style={styles.addText}>Add New Pet</Text>
          </TouchableOpacity>
        </Link>
      </View>

    </View>
  )
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'white'
  },

  /* 🔍 Search Bar Style */
  searchContainer:{
  flexDirection:'row',
  alignItems:'center',
  backgroundColor:'#e8d18f',
  paddingHorizontal:15,
  paddingVertical:10,
  borderRadius:14,
  marginTop:15,
  marginBottom:4,
  borderWidth:1,
  borderColor:'#e6e8f0'
},

searchInput:{
  flex:1,
  fontSize:16
},
bottomContainer:{
  position:'absolute',
  bottom:8,
  left:0,
  right:0,
  alignItems:'center'
},
  addNewPetContainer:{
  flexDirection:'row',
  alignItems:'center',
  gap:8,
  paddingVertical:12,
  paddingHorizontal:22,
  backgroundColor:'#FFD36E',
  borderRadius:30,

  shadowColor:'#000',
  shadowOffset:{ width:0, height:4 },
  shadowOpacity:0.2,
  shadowRadius:6,

  elevation:6
},
addText:{
  fontFamily:'outfit-medium',
  color:'#5B3A00',
  fontSize:15
}
  

})