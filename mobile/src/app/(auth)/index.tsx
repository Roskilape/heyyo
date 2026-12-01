import { Image } from "expo-image"
import { ActivityIndicator, Button, useWindowDimensions, StyleSheet, Text, View, Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import useAuthSocial from '../../../hooks/useSocialAuth'

export default function HomeScreen() {

  const { handleSocialAuth, loadingStrategy } = useAuthSocial();
  const isLoading = false

  const { width, height } = useWindowDimensions();


  return (
    <View className='flex-1 bg-surface-dark '>
      {/* todo: animated orbs */}
      <View className='absolute inset-0 overflow-hidden'></View>
      <View className='flex-1'>
        {/* Top Section - Branding */}
        <View className="items-center pt-10 flex gap-4">
          <Image
            source={require("../../../assets/images/logo.png")}
            style={{ width: 100, height: 100, marginVertical: -20 }}
            contentFit="contain"
          />
          <Text className="text-4xl font-bold text-primary font-serif tracking-wider uppercase">
            Hey yo!
          </Text>
        </View>

        <View className="flex-1 justify-center items-center px-6">
          {/* CENTER SECTION - HERO IMG */}
          <Image
            source={require("../../../assets/images/auth.png")}
            style={{
              width: width - 48,
              height: height * 0.3,
            }}
            contentFit="contain"
          />

          {/* Headline */}
          <View className="mt-6 items-center">
            <Text className="text-5xl font-bold text-foreground text-center font-sans">
              Connect & Chat
            </Text>
            <Text className="text-3xl font-bold text-primary font-mono">Seamlessly</Text>
          </View>
          {/* AUTH BUTTONS */}
          <View className='flex-row gap-4 mt-10'>
            {/* Google BTN */}
            <Pressable
              className="flex-1 flex-row items-center justify-center gap-2 bg-white/95 py-4 rounded-2xl active:scale-[0.97]"
              disabled={isLoading}
              accessibilityRole="button"
              accessibilityLabel="Continue with Google"
              onPress={() => handleSocialAuth("oauth_google")}
            >
              {loadingStrategy === "oauth_google" ? (
                <ActivityIndicator size="small" color="#1a1a1a" />
              ) : (
                <>
                  <Image
                    source={require("../../../assets/images/google.png")}
                    style={{ width: 20, height: 20 }}
                    contentFit="contain"
                  />
                  <Text className="text-gray-900 font-semibold text-sm">Google</Text>
                </>
              )}
            </Pressable>
            <Pressable
              className="flex-1 flex-row items-center justify-center gap-2 bg-white/10 py-4 rounded-2xl border border-white/20 active:scale-[0.97]"
              disabled={isLoading}
              accessibilityRole="button"
              accessibilityLabel="Continue with Apple"
              onPress={() => handleSocialAuth("oauth_apple")}
            >
              {loadingStrategy === "oauth_apple" ? (
                <ActivityIndicator size="small" color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons name="logo-apple" size={20} color="#FFFFFF" />
                  <Text className="text-foreground font-semibold text-sm">Apple</Text>
                </>
              )}
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  )
}