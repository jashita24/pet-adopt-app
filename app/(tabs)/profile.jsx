import { View, Text, Image, StyleSheet, TouchableOpacity, FlatList } from 'react-native'
import React from 'react'
import { useUser, useAuth } from '@clerk/clerk-expo'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import Colors from '../../constants/Colors'

export default function Profile() {
  const { user } = useUser();
  const { signOut } = useAuth();
  const router = useRouter();

  // Menu Items ka data design ke hisaab se
  const MenuList = [
    {
      id: 1,
      name: 'Add Post',
      icon: 'add-circle',
      path: '/add-new-pet', // Apna path check kar lein
      backColor: '#FFF9C4', // Light Yellow
    },
    {
     id: 5, // Unique ID
     name: 'My Post',
     icon: 'list-circle', // Ya 'grid'
     path: '/user-post', 
     backColor: '#FFCCBC'
  
      },
    {
      id: 2,
      name: 'Favorites',
      icon: 'heart',
      path: '/(tabs)/favourite',
      backColor: '#F8BBD0', // Light Pink
    },
    {
      id: 3,
      name: 'Inbox',
      icon: 'chatbubble',
      path: '/(tabs)/inbox',
      backColor: '#C5CAE9', // Light Blue
    },
    {
      id: 4,
      name: 'Logout',
      icon: 'log-out',
      path: 'logout',
      backColor: '#C8E6C9', // Light Green
    }
  ];

  const onPressMenu = (menu) => {
    if (menu.path === 'logout') {
      signOut();
      return;
    }
    router.push(menu.path);
  }

  return (
    <View style={styles.container}>
      
      {/* User Info Section */}
      <View style={styles.userSection}>
        <Image source={{ uri: user?.imageUrl }} style={styles.avatar} />
        <Text style={styles.username}>{user?.fullName}</Text>
        <Text style={styles.email}>{user?.primaryEmailAddress?.emailAddress}</Text>
      </View>

      {/* Menu List Section */}
      <View style={{ marginTop: 20 }}>
        <FlatList
          data={MenuList}
          renderItem={({ item }) => (
            <TouchableOpacity 
              onPress={() => onPressMenu(item)}
              style={[styles.menuItem, { backgroundColor: item.backColor }]}
            >
              <Ionicons name={item.icon} size={24} color="black" />
              <Text style={styles.menuText}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 20,
    flex: 1,
    backgroundColor: '#fff'
  },
  header: {
    fontFamily: 'poppins-bold',
    fontSize: 30,
    textAlign: 'left'
  },
  userSection: {
    alignItems: 'center',
    marginVertical: 25
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFF9C4', // Placeholder color
    borderWidth: 1,
    borderColor: '#000'
  },
  username: {
    fontFamily: 'poppins-bold',
    fontSize: 22,
    marginTop: 10
  },
  email: {
    fontFamily: 'poppins',
    fontSize: 16,
    color: 'gray'
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Text center karne ke liye
    padding: 15,
    marginVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#000',
    gap: 10
  },
  menuText: {
    fontFamily: 'poppins-medium',
    fontSize: 18,
    textAlign: 'center'
  }
})