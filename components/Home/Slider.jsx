import { View, FlatList, Image, StyleSheet, Dimensions } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { supabase } from '../../config/supabase'

const { width } = Dimensions.get('window')

export default function Slider() {

  const [sliderList, setSliderList] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const flatListRef = useRef(null)

  useEffect(() => {
    GetSliders()
  }, [])

  useEffect(() => {
    if (sliderList.length === 0) return

    const interval = setInterval(() => {
      let nextIndex = currentIndex + 1

      if (nextIndex >= sliderList.length) {
        nextIndex = 0
      }

      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true
      })

      setCurrentIndex(nextIndex)

    }, 3000)

    return () => clearInterval(interval)

  }, [currentIndex, sliderList])

  const GetSliders = async () => {
    const { data, error } = await supabase
      .from('sliders')
      .select('*')

    if (error) {
      console.log('Error fetching sliders:', error)
      return
    }

    setSliderList(data)
  }

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index)
    }
  }).current

  return (
    <View style={{ marginTop: 5 }}>
      <FlatList
        ref={flatListRef}
        data={sliderList}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        onViewableItemsChanged={onViewableItemsChanged}
        renderItem={({ item }) => (
          <View style={{ width }}>
            <Image
              source={{ uri: item.image_url }}
              style={styles.SliderImage}
                
            />
          </View>
        )}
      />

      <View style={styles.pagination}>
        {sliderList.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index && styles.activeDot
            ]}
          />
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  SliderImage: {
    width: width * 0.95,
    height: 200,
    borderRadius: 15,
    alignSelf: 'center'
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10
  },
  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 4
  },
  activeDot: {
    backgroundColor: '#000',
    width: 16
  }
})