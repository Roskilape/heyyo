import { Redirect, Tabs } from 'expo-router'
import { Ionicons } from "@expo/vector-icons"
import { useAuth } from '@clerk/expo'
import AuthSync from '@/components/AuthSync'

const TabLayout = () => {
    const { isLoaded, isSignedIn } = useAuth()

    if (!isLoaded) return null;

    if (!isSignedIn) return <Redirect href={("/(auth)")} />
    return (
        <>
            <AuthSync />
            <Tabs screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: "#0D0D0F",
                    borderTopColor: "#1A1A1D",
                    borderTopWidth: 1,
                    height: 80,
                    paddingTop: 8,
                },
                tabBarActiveTintColor: "#F4A261",
                tabBarInactiveTintColor: "#6B6B70",
                tabBarLabelStyle: { fontSize: 12, fontWeight: "600" }
            }}>

                <Tabs.Screen name='chat' options={{
                    title: "Chats",
                    tabBarIcon: ({ color, focused, size }) => (
                        <Ionicons
                            name={focused ? "chatbubbles" : "chatbubbles-outline"}
                            size={size}
                            color={typeof color === 'string' ? color : undefined}
                        />
                    )
                }} />
                <Tabs.Screen name='profile' options={{
                    title: "Profile",
                    tabBarIcon: ({ color, focused, size }) => (
                        <Ionicons
                            name={focused ? "person" : "person-outline"}
                            size={size}
                            color={typeof color === 'string' ? color : undefined}
                        />
                    )

                }} />
            </Tabs>
        </>
    )
}

export default TabLayout
