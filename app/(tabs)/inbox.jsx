import { View, FlatList } from 'react-native'
import React, { useEffect, useState } from 'react'
import { supabase } from '../../config/supabase'
import { useUser } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
import UserItem from "../../components/Inbox/UserItem";

export default function Inbox() {

  const { user } = useUser();
  const router = useRouter();
  const [chatList, setChatList] = useState([]);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    if (user) {
      getChatList();
    }
  }, [user]);

  // 🔥 FETCH ALL CHATS + FILTER CURRENT USER
  const getChatList = async () => {

    setLoader(true);

    const userEmail = user?.primaryEmailAddress?.emailAddress;

    const { data, error } = await supabase
      .from('chats')
      .select('*');

    if (error) {
      console.log("Error fetching inbox:", error);
      setLoader(false);
      return;
    }

    // ✅ Filter chats where current user exists
    const filteredChats = data.filter(chat =>
      chat.users?.some(u => u.email === userEmail)
    );

    setChatList(filteredChats);
    setLoader(false);
  };

  // 🔥 Map Other User
  const mapOtherUserList = () => {

    const userEmail = user?.primaryEmailAddress?.emailAddress;

    return chatList.map((record) => {

      const otherUser = record.users?.find(
        u => u.email !== userEmail
      );

      if (!otherUser) return null;

      return {
        docId: record.id,
        userImage: otherUser.imageUrl,
        name: otherUser.name,
        email: otherUser.email,
        petName: record.petName || "Pet Inquiry"
      };

    }).filter(Boolean);
  };

  return (
    <View style={{ padding: 20, flex: 1, backgroundColor: 'white' }}>

      <FlatList
        data={mapOtherUserList()}
        refreshing={loader}
        onRefresh={getChatList}
        ItemSeparatorComponent={() => (
          <View style={{ height: 15 }} />
        )}
        keyExtractor={(item) => item.docId}
        renderItem={({ item }) => (
          <UserItem
            userInfo={item}
            onPress={() =>
              router.push(`/chat/${item.docId}?name=${item.name}`)
            }
          />
        )}
      />

    </View>
  );
}