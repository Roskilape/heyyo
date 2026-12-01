import { Redirect, Stack } from 'expo-router'
import { useAuth } from '@clerk/expo'

const AuthLayout = () => {

  const { isSignedIn, isLoaded } = useAuth()

  if (!isLoaded) return null

  if (isSignedIn) {
    return <Redirect href={"/(tabs)/chat"} />
  }
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name='index' />
    </Stack>
  )
}

export default AuthLayout