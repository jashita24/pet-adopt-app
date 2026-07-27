import { Stack } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { ClerkProvider } from "@clerk/clerk-expo";
import { GestureHandlerRootView } from 'react-native-gesture-handler';


const tokenCache = {
  async getToken(key) {
    try {
      const item = await SecureStore.getItemAsync(key);   // ✅ FIXED
      if (item) {
        console.log(`${key} was used 🔐`);
      } else {
        console.log("No value stored under key: " + key);
      }
      return item;
    } catch (error) {
      console.error("SecureStore getItem error:", error);
      await SecureStore.deleteItemAsync(key);
      return null;
    }
  },

  async saveToken(key, value) {
    try {
      return await SecureStore.setItemAsync(key, value);
    } catch (err) {
      console.error("SecureStore save error:", err);
    }
  },
};

export default function RootLayout() {
  const publishableKey = process.env.EXPO_PUBLIC_CLK_PUBLISHABLE_KEY;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ClerkProvider 
        publishableKey={publishableKey}
        tokenCache={tokenCache}
      > 
        <Stack screenOptions={{ headerShown: false }} />
      </ClerkProvider>
    </GestureHandlerRootView>
  );
}