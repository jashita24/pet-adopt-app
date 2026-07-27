import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ChatLayout() {
  const router = useRouter();
  // We pull the 'id' here so the header knows which pet-details to open
  const { id } = useLocalSearchParams();

  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',
        headerShown: true, // Ensures the header is forced to show
        headerLeft: () => (
          <TouchableOpacity 
            style={{ marginLeft: 10 }}
            onPress={() => {
              if (id) {
                // Navigates specifically to pet-details with the ID
                router.push({ pathname: '/pet-details', params: { id: id } });
              } else {
                // Fallback if no ID is found
                router.back();
              }
            }}
          >
            <Ionicons name="chevron-back" size={28} color="#007AFF" />
          </TouchableOpacity>
        ),
      }}
    />
  );
}