import { View, Text, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import Category from './Category'
import { supabase } from '../../config/supabase'
import PetListItem from './PetListItem'

export default function PetListByCategory({ searchText }) {

  const [petList, setPetList] = useState([])
  const [Loader, setLoader] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('Dogs')

  useEffect(() => {
    GetPetList(selectedCategory)
  }, [searchText])

  const GetPetList = async (category) => {
    try {

      setLoader(true)
      setSelectedCategory(category)

      let query = supabase
        .from('pets')
        .select('*')

      // 🔍 SEARCH FILTER
      if (searchText && searchText.length > 0) {
        query = query.or(
          `name.ilike.%${searchText}%,breed.ilike.%${searchText}%,category.ilike.%${searchText}%`
        )
      } 
      else {
        // 📂 CATEGORY FILTER
        query = query.eq('category', category)
      }

      const { data, error } = await query

      if (error) {
        console.log("Supabase Error:", error)
      } else {
        setPetList(data)
      }

      setLoader(false)

    } catch (error) {
      console.log("ERROR fetching pets:", error)
      setLoader(false)
    }
  }

  return (
    <View style={{ flex: 1 }}>

      <Category category={(value) => GetPetList(value)} />

      <FlatList
        data={petList}
        numColumns={2}
        refreshing={Loader}
        onRefresh={() => GetPetList(selectedCategory)}
        keyExtractor={(item, index) => index.toString()}
        columnWrapperStyle={{
          justifyContent: 'space-between'
        }}
        contentContainerStyle={{
          paddingBottom: 140
        }}
        renderItem={({ item }) => <PetListItem pet={item} />}
      />

    </View>
  )
}