import { View, Image, Text, Pressable } from 'react-native'
import React from 'react'
import colors from '../../constants/Colors'
import * as WebBrowser from 'expo-web-browser'
import { useOAuth } from '@clerk/clerk-expo'
import * as Linking from 'expo-linking'

export const useWarmupBrowser = () => {
  React.useEffect(() => {
    void WebBrowser.warmUpAsync()
    return () => {
      void WebBrowser.coolDownAsync()
    }
  }, [])
}

WebBrowser.maybeCompleteAuthSession()

export default function LoginScreen() {

  useWarmupBrowser();

  const { startOAuthFlow } = useOAuth({ strategy: 'oauth_google' })

  const onPress = React.useCallback(async () => {
    try {
      const { createdSessionId, signUp, setActive } = await startOAuthFlow({
        redirectUrl: Linking.createURL('/home', { scheme: 'myapp' }),

      });

      if (createdSessionId) {
        await setActive({ session: createdSessionId })   // ✅ FIXED
      } else {
        console.log("Sign in / Sign up needed.")
      }

    } catch (err) {
      console.error('OAuth error: ', err)
    }
  }, [startOAuthFlow])   // ✅ FIXED

  return (
    <View style={{ backgroundColor: colors.WHITE, height: '100%' }}>
      <Image
        source={require('../../assets/images/login.png')}
        style={{ width: '100%', height: 500 }}
      />

      <View style={{ padding: 20, alignItems: 'center' }}>

        <Text style={{
          fontFamily: 'outfit-bold',
          fontSize: 40,
          textAlign: 'center'
        }}>
          Ready to make a friend?
        </Text>

        <Text style={{
          fontFamily: 'outfit',
          fontSize: 20,
          textAlign: 'center',
          color: colors.gray,
          marginTop: 10
        }}>
          Let's adopt the pet which you like and make their life again
        </Text>

        <Pressable
          onPress={onPress}
          style={{
            padding: 14,
            marginTop: 100,
            backgroundColor: colors.PRIMARY,
            width: '100%',
            borderRadius: 14
          }}>

          <Text style={{
            fontFamily: 'outfit-medium',
            fontSize: 20,
            textAlign: 'center'
          }}>
            Get Started
          </Text>

        </Pressable>
      </View>
    </View>
  )
}