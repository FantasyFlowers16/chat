<template>
  <div class="chat-list">
    <div class="chat-list__contacts">
      <div v-if="isLoading" class="chat-list__loading"> Загрузка... </div>
      <div v-else-if="error" class="chat-list__error"> {{ error }}</div>
      <div v-else>
        <contact-item @click="handleSelectChat(item.id)" v-for="item in chatList " :key="item.id" :chat="item" />
      </div>
    </div>
    <div class="chat-list__dialog">
      <message-list :activeChat="activeChat" />
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import ContactItem from '@/components/ContactItem.vue';
import MessageList from '@/components/MessageList.vue';
import { useChatStore } from '@/stores/ChatStore';
import { storeToRefs } from 'pinia';
import type { ChatItem } from '@/types/chat';


const chatStore = useChatStore();

const { chatList, isLoading, error } = storeToRefs(chatStore);
const { loadUsers } = chatStore;

const activeChat =  ref<ChatItem | null>(null)

const handleSelectChat = (id: number) => {
  chatStore.setActiveId(id)
}

onMounted(() => {
  loadUsers()
})
</script>
<style scoped lang="scss">
.chat-list {
  display: grid;
  grid-template-columns: 1fr 3fr;
  height: 100%;    
  overflow: hidden;

  @media (max-width: 640px) {

  }

  &__contacts {
    background-color: $color-primary;
    display: flex;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
    
    &-wrapper {
      flex: 1;
      overflow-y: auto;
      padding: 8px;
    }
  }

  &__dialog {
    display: flex;
    flex-direction: column;
    background-color: $color-secondary;
    min-height: 0;
    overflow: hidden;
  }

  
  &__loading, &__error {
    padding: 10px;
    font-size: 18px;
  }

  &__error {
    color: $color-error;
  }
}
</style>