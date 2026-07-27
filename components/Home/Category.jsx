import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { supabase } from '../../config/supabase'
import Colors from '../../constants/Colors'

export default function Category({ category }) {

  const [categoryList, setCategoryList] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('Dogs')

  useEffect(() => {
    GetCategory()
  }, [])

  const GetCategory = async () => {
    try {
      const { data, error } = await supabase
        .from('category')
        .select('*')

      if (error) {
        console.log("Category Fetch Error:", error)
        return
      }

      // 🔥 Custom order fix
      const order = ['Dogs', 'Cats', 'Birds', 'Rabbits']

      const sortedData = order
        .map(name => data.find(item => item.name === name))
        .filter(Boolean)

      setCategoryList(sortedData)

    } catch (error) {
      console.log("Error fetching categories:", error)
    }
  }

  return (
    <View style={{ marginTop: 1, marginBottom: 5 }}>
      <Text style={styles.heading}>Category</Text>

      <FlatList
        data={categoryList}
        numColumns={4}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => {
              setSelectedCategory(item.name)
              category(item.name)
            }}
          >
            <View
              style={[
                styles.container,
                selectedCategory === item.name && styles.selectedCategoryConatiner
              ]}
            >
              <Image
                source={{ uri: item?.image_url }}
                style={styles.icon}
              />
            </View>

            <Text
              style={[
                styles.categoryText,
                selectedCategory === item.name && styles.selectedCategoryText
              ]}
            >
              {item?.name}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 20,
    marginBottom: 10
  },

  container: {
    backgroundColor: Colors.LIGHT_PRIMARY,
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 15,
    borderColor: Colors.PRIMARY,
    margin: 5
  },

  selectedCategoryConatiner: {
    backgroundColor: Colors.SECONDARY,
    borderColor: Colors.SECONDARY
  },

  icon: {
    width: 40,
    height: 40
  },

  categoryText: {
    textAlign: 'center',
    fontSize: 14,
    marginTop: 6,
    color: '#555'
  },

  selectedCategoryText: {
    color: Colors.PRIMARY,
    fontSize: 15
  }
})