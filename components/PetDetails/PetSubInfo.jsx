import { View, Text } from 'react-native'
import React from 'react'
import PetSubInfoCard from './PetSubInfoCard';

export default function PetSubInfo({ pet }) {

  const isBird = pet?.category?.toLowerCase().includes('bird');

  return (
    <View style={{
      padding: 20
    }}>
      <View style={{
        flexDirection: 'row',
      }}>
        <PetSubInfoCard 
          icon={require('../../assets/images/calender.png')} 
          title="Age" 
          value={pet?.age + " years"} 
        />

        <PetSubInfoCard 
          icon={require('../../assets/images/bone.png')} 
          
          title={isBird ? "Species" : "Breed"} 
          value={pet?.breed} 
        />
      </View>

      <View style={{
        flexDirection: 'row',
      }}>
        <PetSubInfoCard 
          icon={require('../../assets/images/sex.png')} 
          title="Sex" 
          value={pet?.gender || pet?.sex} 
        />

        <PetSubInfoCard 
          icon={require('../../assets/images/weight.png')} 
          title="Weight" 
          value={
            isBird 
              ? pet?.weight + " g" 
              : pet?.weight + " kg"
          } 
        />
      </View>
    </View>
  )
}
