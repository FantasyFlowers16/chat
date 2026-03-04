<template>
  <div v-if="!activeChat" class="message-list__placeholder">
    Выберите чат для просмотра.
  </div>

  <div class="message-list" v-if="activeChat?.msgList">
    <div class="message-list__header">
      {{ activeChat.name }}
      <div :class="['message-list__status', { 'message-list__status--online': !activeChat?.lastOnlineTime }]"> 
        {{ statusText }}
      </div>
    </div>
    
    <div ref="messagesWrapper" class="message-list__wrapper" v-if="activeChat?.msgList.length">
      <transition-group name="message" tag="div" class="messages-container">
        <div 
          :class="['message-list__item', { 'message-list__item--right': item.fromMe }]"
          v-for="item in activeChat?.msgList"
          :key="item.id"
        >
          {{ item.text }}
          
          <div class="message-list__time">{{ formatDate(item.time) }}</div>
        </div>
      </transition-group>
    </div>
    <div v-else class="message-list__wrapper">У&nbsp;вас пока нет сообщений с&nbsp;этим пользователем!</div>
    
    <div class="message-list__input-container">
      <textarea v-model="inputText" class="message-list__input" @keyup.enter="handleEnterKey" />
      <button 
        :class="['message-list__send-btn', { 'message-list__send-btn--disabled': !inputText.trim() }]" 
        type="button" 
        @click="handleSendMessage"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M2 21L21 12L2 3V10L15 12L2 14V21Z" fill="currentColor"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatDate } from '@/shared/utils/formatter';
import { useChatStore } from '@/stores/ChatStore';
import { storeToRefs } from 'pinia';
import { computed, nextTick, onUnmounted, ref, watch } from 'vue';

const chatStore = useChatStore();
const { activeChat } = storeToRefs(chatStore);

const inputText = ref('')
const messagesWrapper = ref<HTMLElement | null>(null);

let messageTimeout: ReturnType<typeof setTimeout> | null = null
let statusTimeout: ReturnType<typeof setTimeout> | null = null

const statusText = computed(() => {
  return activeChat.value?.lastOnlineTime ? `Был(а) ${formatDate(activeChat.value.lastOnlineTime)}` : 'online'
})

const handleEnterKey = (event: KeyboardEvent) => {
  if (event.shiftKey) {
    return
  }

  handleSendMessage()
}

const handleSendMessage = () => {
  if (!activeChat.value?.id || !inputText.value.trim()) {
    return
  }

  if (messageTimeout) {
    clearTimeout(messageTimeout)
  }

  chatStore.addNewMessage(activeChat.value.id, inputText.value)
  inputText.value = ''


  
  messageTimeout = setTimeout(() => {
    chatStore.addNewMessage(activeChat.value!.id, 'Спасибо за сообщение!', false)
  }, 1000);
}

const scrollToBottom = () => {
  if (messagesWrapper.value) {
    messagesWrapper.value.scrollTo({ behavior: 'smooth', top: messagesWrapper.value.scrollHeight })
  }
};

watch(() => activeChat.value?.msgList?.length, () => {
  nextTick(() => {
    scrollToBottom();
  });
});

// для демонстрации смены статуса, сам код бесполезный
watch(() => activeChat.value?.id, () => {
  if(!activeChat.value?.id) {
    return
  }

  if (statusTimeout) {
    clearTimeout(statusTimeout)
  }


  statusTimeout = setTimeout(() => {
    chatStore.updateOnlineStatus(activeChat.value!.id, null)
  }, 1000);
});

onUnmounted(() => {
  if (messageTimeout) {
    clearTimeout(messageTimeout)
  }

  if (statusTimeout) {
    clearTimeout(statusTimeout)
  }
})
</script>

<style scoped lang="scss">
.message-list {
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;

  &__header {
    background-color: $color-light;
    padding: 10px 15px;
  }

  &__wrapper {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
  }
  
  .messages-container {
    display: flex;
    flex-direction: column;
  }

  &__status {
    color: $color-text-light;

    &--online {
      color: $color-success
    }
  }

  &__time {
    margin-top: 6px;
    font-size: 12px;
    color: $color-text-light;
  }
  
  &__item {
    margin: 10px 5px;
    padding: 10px;
    border-radius: 10px;
    background-color: $color-primary;
    width: 80%;
    color: $color-text;
    
    &--right {
      align-self: flex-end;
    }
  }
  
  &__input-container {
    flex-shrink: 0;
    position: relative;
    display: flex;
    align-items: center;
  }
  
  &__input {
    width: 100%;
    padding: 12px 44px 12px 16px;
    border: 2px solid $color-secondary;
    border-radius: 24px;
  }
  
  &__send-btn {
    position: absolute;
    right: 8px;
    width: 32px;
    height: 32px;
    border: none;
    background: none;
    color: $color-secondary;
    transition: .3s ease all;
    cursor: pointer;

    &--disabled {
      pointer-events: none;
      color: $color-text-light;
    }
  }
  
  &__placeholder {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #999;
  }
}

// Анимация сообщений
.message-enter-active {
  transition: all 0.2s ease-out;
}

.message-enter-from {
  opacity: 0;
  transform: translateY(50px);
}

.message-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>