import { ClerkProvider } from '@clerk/expo'
import { tokenCache } from '@clerk/expo/token-cache'
import { StatusBar } from 'expo-status-bar';
import { Stack } from "expo-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

import '../global.css';
import SafeScreen from '@/components/SafeScreen';
import * as Sentry from '@sentry/react-native';


Sentry.init({
  dsn: 'https://2d620bcf2aa2c5f81b6c1da2b51f810e@o4512528206790656.ingest.de.sentry.io/4512531593560144',

  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,

  // Enable Logs
  enableLogs: true,

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: __DEV__

  // configure the Session Replay
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
  integrations: [Sentry.mobileReplayIntegration(),
  Sentry.reactNativeTracingIntegration({
    traceFetch: true,
    traceXHR: true,
    enableHTTPTimings: true,
  })
  ]


});


export default Sentry.wrap(function RootLayout() {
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
            <Stack.Screen name='new-chat' options={{
              animation: "slide_from_bottom",
              presentation: "modal",
              gestureEnabled: true
            }} />
          </Stack>
          <StatusBar style="light" />
        </ClerkProvider>
      </QueryClientProvider>
    </SafeScreen>
  );
}
)