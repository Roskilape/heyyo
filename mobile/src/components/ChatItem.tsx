import { View, Text } from 'react-native'
import React from 'react'
import { Chat } from 'types'


interface ChatProps {
    chat: Chat;
    onPress: (item: Chat) => void;
}

const ChatItem = ({ chat, onPress }: ChatProps) => {
    return (
        <View>
            <Text>ChatItem</Text>
        </View>
    )
}

export default ChatItem