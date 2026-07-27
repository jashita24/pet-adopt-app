import { View, FlatList } from "react-native";
import React, { useState, useCallback } from "react";
import { useUser } from "@clerk/clerk-expo";
import { supabase } from "../../config/supabase";
import PetListItem from "../../components/Home/PetListItem";
import { useFocusEffect } from "@react-navigation/native";

export default function Favourite() {

  const { user } = useUser();
  const [favPetList, setFavPetList] = useState([]);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (user) {
        GetFavPetList();
      }
    }, [user])
  );

  const GetFavPetList = async () => {

    try {

      setLoading(true);

      const { data, error } = await supabase
        .from("user_fav_pet")
        .select(`
          pet_id,
          pets (*)
        `)
        .eq("user_email", user?.primaryEmailAddress?.emailAddress);

      if (error) {
        console.log("Fav Fetch Error:", error);
        setLoading(false);
        return;
      }

      // pets object extract
      const pets = data.map(item => item.pets);

      setFavPetList(pets);
      setLoading(false);

    } catch (error) {
      console.log("Fav Fetch Crash:", error);
      setLoading(false);
    }
  };

  return (
    <View style={{ padding: 20, marginTop: 15 }}>
      <FlatList
        data={favPetList}
        numColumns={2}
        refreshing={loading}
        onRefresh={GetFavPetList}
        keyExtractor={(item) => item.id.toString()}
        columnWrapperStyle={{
          justifyContent: "space-between",
          marginBottom: 15,
        }}
        contentContainerStyle={{
          paddingBottom: 50,
        }}
        renderItem={({ item }) => (
          <View style={{ width: "48%" }}>
            <PetListItem pet={item} />
          </View>
        )}
      />
    </View>
  );
}