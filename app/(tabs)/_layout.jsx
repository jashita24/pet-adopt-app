import { View, Text, TouchableOpacity } from "react-native";
import { Tabs, useRouter } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';
import colors from '../../constants/Colors'

export default function TabsLayout() {
  const router = useRouter();

  // Ye ek helper function hai jo back button return karega
  const BackButton = () => (
    <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 15 }}>
      <Ionicons name="arrow-back" size={24} color={colors.PRIMARY} />
    </TouchableOpacity>
  );

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.PRIMARY,
      }}
    >
      <Tabs.Screen 
        name="home" 
        options={{
          title: 'Home',
          headerShown: false, // arrow nahi chahiye
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
        }}
      />
      
      <Tabs.Screen 
        name="favourite" 
        options={{
          title: 'Favourites',
          headerShown: true,
          headerLeft: () => <BackButton />, // arrow yahan dikhega
          tabBarIcon: ({ color }) => <Ionicons name="heart" size={24} color={color} />,
        }}
      />
      
      <Tabs.Screen 
        name="inbox" 
        options={{
          title: 'Inbox',
          headerShown: true,
          headerLeft: () => <BackButton />,
          tabBarIcon: ({ color }) => <Ionicons name="chatbubble" size={24} color={color} />,
        }}
      />
      
      <Tabs.Screen 
        name="profile"
        options={{
          title: 'Profile',
          headerShown: true,
          headerLeft: () => <BackButton />,
          tabBarIcon: ({ color }) => <Ionicons name="people" size={24} color={color} />,
        }}
        
      />
    </Tabs>
  );
}