import AuthSync from '@/components/AuthSync';
import { ActivityIndicator, FlatList, Pressable, ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useChats } from 'hooks/useChats';
import ChatItem from '@/components/ChatItem';
import Header from '@/components/Header';
import EmptyUi from '@/components/EmptyUi';
import { Chat } from 'types';


const ChatTab = () => {

    const router = useRouter()
    const { data: chats, isLoading, error, refetch } = useChats()


    if (isLoading) {
        return (
            <View className='flex-1 bg-surface justify-center items-center'>
                <ActivityIndicator size="large" color="#F4A261" />
            </View>
        )
    }


    if (error) {
        return (
            <View className="flex-1 bg-surface items-center justify-center">
                <Text className="text-red-500 text-3xl">Failed to load chats</Text>
                <Pressable onPress={() => refetch()} className="mt-4 px-4 py-2 bg-primary rounded-lg">
                    <Text className="text-foreground">Retry</Text>
                </Pressable>
            </View>
        );
    }

    const handleChatPress = (chat: Chat) => {
        router.push({
            pathname: '/chat/[id]',
            params: {
                id: chat._id,
                participantId: chat.participant._id,
                name: chat.participant.name,
                avatar: chat.participant.avatar
            }
        })
    }
    return (
        <View className='bg-surface-dark flex-1 items-center justify-center'>
            <FlatList
                data={chats}
                renderItem={({ item }) => <ChatItem chat={item} onPress={() => handleChatPress(item)} />}
                keyExtractor={(item) => item._id}
                contentInsetAdjustmentBehavior="automatic"
                contentContainerStyle={{
                    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24
                }}
                ListHeaderComponent={<Header />}
                ListEmptyComponent={<EmptyUi
                    title="No chats yet"
                    subtitle="Start a conversation!"
                    iconName="chatbubbles-outline"
                    iconColor="#6B6B70"
                    iconSize={64}
                    buttonLabel="New Chat"
                    onPressButton={() => router.push("/new-chat")}
                />}
            />

        </View>
    )
}

export default ChatTab