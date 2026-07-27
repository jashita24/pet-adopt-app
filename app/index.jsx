import { useUser } from '@clerk/clerk-expo'
import { Redirect, useRootNavigationState } from 'expo-router'
import { View } from 'react-native'

export default function Index() {
  const { user, isLoaded } = useUser()
  const rootNavigationState = useRootNavigationState()

  // Wait until navigation & Clerk are ready
  if (!isLoaded || !rootNavigationState?.key) {
    return null
  }

  // If logged in → go to home
  if (user) {
    return <Redirect href='/(tabs)/home' />
  }

  // If not logged in → go to login
  return <Redirect href='/login' />
}
