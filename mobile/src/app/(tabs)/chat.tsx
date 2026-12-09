import AuthSync from '@/components/AuthSync';
import { ScrollView, Text } from 'react-native';


const ChatTab = () => {
    return (
        <ScrollView className='bg-surface-dark' contentInsetAdjustmentBehavior='automatic'>
            <AuthSync />
            <Text className='text-white'>Chat Tab</Text>

        </ScrollView>
    )
}

export default ChatTab