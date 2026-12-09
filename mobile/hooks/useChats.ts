import { useQuery } from '@tanstack/react-query';
import { useApi } from '../lib/axios';
import { Chat } from 'types';

export const useChats = () => {
  const { apiWithAuth } = useApi();

  return useQuery({
    queryKey: ['chats'],
    queryFn: async (): Promise<Chat[]> => {
      const { data } = await apiWithAuth({
        method: 'GET',
        url: '/chats',
      });
      return data as Chat[];
    },
  });
};
