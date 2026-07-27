import { View, Text, FlatList, Alert, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { supabase } from "../../config/supabase";
import { useUser } from '@clerk/clerk-expo'
import PetListItem from '../../components/Home/PetListItem'
import { Ionicons } from '@expo/vector-icons'
import { Stack } from 'expo-router'
import Colors from '../../constants/Colors'

export default function UserPost() {
    const { user } = useUser();
    const [userPostList, setUserPostList] = useState([]);
    const [loader, setLoader] = useState(false);

    useEffect(() => {
        if (user) {
            GetUserPosts();
        }
    }, [user]);

    // 🔥 Supabase Fetch
    const GetUserPosts = async () => {
        try {
            setLoader(true);

            const { data, error } = await supabase
                .from('pets')
                .select('*')
                .eq('userEmail', user?.primaryEmailAddress?.emailAddress);

            if (error) {
                console.log("Fetch Error:", error);
            } else {
                setUserPostList(data);
            }

            setLoader(false);
        } catch (error) {
            console.log("ERROR fetching posts:", error);
            setLoader(false);
        }
    };

    // 🔥 Supabase Delete
    const OnDeletePost = (id) => {
        Alert.alert(
            'Delete Post',
            'Are you sure you want to delete this post? This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Yes, Delete',
                    style: 'destructive',
                    onPress: async () => {
                        const { error } = await supabase
                            .from('pets')
                            .delete()
                            .eq('id', id);

                        if (error) {
                            console.log("Delete Error:", error);
                        } else {
                            GetUserPosts(); // refresh list
                        }
                    }
                }
            ]
        );
    };

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>

            <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: 'My Posts',
                }}
            />

            <FlatList
                data={userPostList}
                numColumns={2}
                onRefresh={GetUserPosts}
                refreshing={loader}
                contentContainerStyle={{ padding: 10 }}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.itemContainer}>
                        <PetListItem pet={item} />
                        <TouchableOpacity
                            onPress={() => OnDeletePost(item.id)}
                            style={styles.deleteBtn}
                        >
                            <Ionicons name="trash" size={18} color="red" />
                            <Text style={styles.deleteText}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                )}
                ListEmptyComponent={
                    !loader && <Text style={styles.emptyText}>No posts found.</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    itemContainer: {
        flex: 1,
        margin: 5,
        backgroundColor: '#fff',
        borderRadius: 10,
        elevation: 2,
        overflow: 'hidden'
    },
    deleteBtn: {
        backgroundColor: '#FFEBEE',
        paddingVertical: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5
    },
    deleteText: {
        color: 'red',
        fontSize: 13
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        color: 'gray'
    }
});