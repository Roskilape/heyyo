import { ClerkProvider } from '@clerk/expo'
import { tokenCache } from '@clerk/expo/token-cache'
import { StatusBar } from 'expo-status-bar';
import { Stack } from "expo-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

import '../global.css';
import SafeScreen from '@/components/SafeScreen';

export default function RootLayout() {
  const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!
  const queryClient = new QueryClient()

  if (!publishableKey) {
    throw new Error('Add your Clerk Publishable Key to the .env file')
  }


  return (
    <SafeScreen>
      <QueryClientProvider client={queryClient}>
        <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#0D0D0F" } }}>
            <Stack.Screen name='(auth)' options={{ animation: "fade" }} />
            <Stack.Screen name='(tabs)' options={{ animation: "fade" }} />
          </Stack>
          <StatusBar style="dark" />
        </ClerkProvider>
      </QueryClientProvider>
    </SafeScreen>
  );
}
