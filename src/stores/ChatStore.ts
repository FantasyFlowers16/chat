import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { generateMessages } from '@/pages/ChatListPage/helpers'
import { faker } from '@faker-js/faker'
import type { UserApi } from './type'
import type { ChatItem } from '@/types/chat'

export const useChatStore = defineStore('chat', () => {
  const BASE_API='https://jsonplaceholder.typicode.com'

  const chatList = ref<ChatItem[]>([])
  const isLoading = ref<boolean>(false)
  const error = ref<string | null>(null)
  const activeId = ref<number|null>(null)

  const activeChat = computed(() => {
    if (!activeId.value) {
      return null
    }
  
    return chatList.value?.find((el)=> el.id === activeId.value)
  })

  const loadUsers = async () => {
    try {
      isLoading.value = true
      error.value = null
      const response = await fetch(`${BASE_API}/users?_limit=5`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: UserApi[] = await response.json();
      chatList.value = data.map((el) => ({
        name: el.name,
        phone: el.phone,
        lastOnlineTime: faker.date.recent() ,
        msgList: generateMessages(),
        id: el.id,
      }))
    } catch (err) {
      error.value = (err as Error).message;
    } finally {
      isLoading.value = false;
    }
  }

  const addNewMessage = (id: number, text: string, fromMe: boolean = true) => {
    const user = chatList.value.find((el) => el.id === id);

    if (user) {
      user.msgList.push({
        id: faker.string.uuid(),
        time: new Date(),
        text,
        fromMe: fromMe,
      });
    }
  }

  const updateOnlineStatus = (id: number, lastOnlineTime: Date | null) => {
    const user = chatList.value.find((el) => el.id === id);

    if (user) {
      user.lastOnlineTime = lastOnlineTime;
    }
  }

  const setActiveId = (id: null | number) => {
    activeId.value = id
  }
  
  return { 
    chatList,
    isLoading,
    activeChat,
    error,
    activeId,
    loadUsers,
    addNewMessage,
    updateOnlineStatus,
    setActiveId
  }
})
