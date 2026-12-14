import { Image } from "expo-image"
import { ActivityIndicator, Button, useWindowDimensions, StyleSheet, Text, View, Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import useAuthSocial from '../../../hooks/useSocialAuth'
import { LinearGradient } from 'expo-linear-gradient'
import AnimatedOrb from "@/components/AnimatedOrb"
import { BlurView } from "expo-blur"

export default function HomeScreen() {

  const { handleSocialAuth, loadingStrategy } = useAuthSocial();
  const isLoading = false

  const { width, height } = useWindowDimensions();


  return (
    <View className='flex-1 bg-surface-dark '>
      <View className="absolute inset-0 overflow-hidden">
        <LinearGradient
          colors={['#0D0D0F', '#1A1A2E', "#16213E", "#0D0D0F"]}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        <AnimatedOrb
          color={['#A78BFA', '#800080']}
          initialX={20}
          initialY={50}
          size={150}
          duration={4000}
          movementX={width * 0.35}
          movementY={height * 0.2}
        />
        <AnimatedOrb
          color={['#A78BFA', '#800080']}
          initialX={30}
          initialY={70}
          size={120}
          duration={4000}
          movementX={width * 0.45}
          movementY={height * 0.3}
        />
        <AnimatedOrb
          color={['#A78BFA', '#800080']}
          initialX={80}
          initialY={10}
          size={80}
          duration={4000}
          movementX={width * 0.35}
          movementY={height * 0.4}
        />

        <AnimatedOrb
          color={['#A78BFA', '#800080']}
          initialX={80}
          initialY={10}
          size={200}
          duration={4000}
          movementX={width * 0.35}
          movementY={height * 0.4}
        />
        <BlurView intensity={70} tint="dark" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
      </View>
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
