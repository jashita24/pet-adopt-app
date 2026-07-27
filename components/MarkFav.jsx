import { View, Pressable } from "react-native";
import React, { useState, useCallback } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useUser } from "@clerk/clerk-expo";
import { useFocusEffect } from "@react-navigation/native";
import Shared from "../Shared/Shared";

export default function MarkFav({ pet, color = "black" }) {
  const { user } = useUser();
  const [favList, setFavList] = useState([]);

  useFocusEffect(
    useCallback(() => {
      user && GetFav();
    }, [user])
  );

  const GetFav = async () => {
    const result = await Shared.GetFavList(user);
    setFavList(result?.favorites ? result?.favorites : []);
  };
  const AddToFav = async () => {
  await Shared.AddFav(user, pet.id);
  setFavList([...favList, pet.id]);
};

  const removeFromFav = async () => {
  await Shared.RemoveFav(user, pet.id);
  const updatedList = favList.filter((item) => item !== pet.id);
  setFavList(updatedList);
};


  return (
    <View>
      {favList.includes(pet.id) ? (
        <Pressable onPress={removeFromFav}>
          <Ionicons name="heart" size={30} color="red" />
        </Pressable>
      ) : (
        <Pressable onPress={AddToFav}>
          <Ionicons name="heart-outline" size={30} color={color} />
        </Pressable>
      )}
    </View>
  );
}
