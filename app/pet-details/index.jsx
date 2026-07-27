import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import React, { useEffect } from "react";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";

import PetInfo from "../../components/PetDetails/PetInfo";
import PetSubInfo from "../../components/PetDetails/PetSubInfo";
import AboutPet from "../../components/PetDetails/AboutPet";
import OwnerInfo from "../../components/PetDetails/OwnerInfo";

import Colors from "../../constants/Colors";
import { useUser } from "@clerk/clerk-expo";
import { supabase } from "../../config/supabase";

export default function PetDetails() {

  const pet = useLocalSearchParams();
  const navigation = useNavigation();
  const { user } = useUser();
  const router = useRouter();

  useEffect(() => {
    navigation.setOptions({
      headerTransparent: true,
      headerTitle: "",
      headerBackVisible: false,
    });
  }, []);

  // ========================
  // 🔥 CHAT INITIATE (FINAL CORRECT)
  // ========================
 const InitiateChat = async () => {
  try {

    const userEmail = user?.primaryEmailAddress?.emailAddress;
    const ownerEmail = pet?.userEmail;

    if (!userEmail || !ownerEmail) return;

    // 🔎 Check existing chat
    const { data: chats } = await supabase
      .from("chats")
      .select("*");

    const existingChat = chats?.find(chat =>
      chat.users?.some(u => u.email === userEmail) &&
      chat.users?.some(u => u.email === ownerEmail)
    );

    if (existingChat) {
      router.push(`/chat/${existingChat.id}?name=${pet?.userName}`);
      return;
    }

    // ➕ Create new chat
    const { data, error } = await supabase
      .from("chats")
      .insert([
        {
          users: [
            {
              email: userEmail,
              imageUrl: user?.imageUrl,
              name: user?.fullName,
            },
            {
              email: ownerEmail,
              imageUrl: pet?.userImage,
              name: pet?.userName,
            },
          ],
          petName: pet?.name || "Pet Inquiry",
        },
      ])
      .select()
      .single();

    if (error) {
      console.log("Chat insert error:", error);
      return;
    }

    router.push(`/chat/${data.id}?name=${pet?.userName}`);

  } catch (error) {
    console.log("Chat error:", error);
  }
};

  return (
    <View style={{ flex: 1 }}>
      <ScrollView>
        <PetInfo pet={pet} onSendPress={InitiateChat} />
        <PetSubInfo pet={pet} />
        <AboutPet pet={pet} />
        <OwnerInfo pet={pet} onSendPress={InitiateChat} />
        <View style={{ height: 70 }} />
      </ScrollView>

      <View style={styles.bottomContainer}>
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: "/adoption",
              params: {
                petId: pet?.id,
                petName: pet?.name,
                ownerName: pet?.userName,
                ownerEmail: pet?.userEmail,
                ownerImage: pet?.userImage,
              },
            })
          }
          style={styles.adoptBtn}
        >
          <Text style={styles.adoptText}>Adopt Me</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  adoptBtn: {
    padding: 15,
    backgroundColor: Colors.PRIMARY,
  },
  adoptText: {
    textAlign: "center",
    fontFamily: "poppins-bold",
    fontSize: 20,
    color: "white",
  },
  bottomContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
});