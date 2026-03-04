<template>
  <div :class="['contact-item', { 'contact-item--active': props.chat?.id === activeId }]">
    <div class="contact-item__name">{{ props.chat?.name }}</div>
    <div class="contact-item__phone">{{ props.chat?.phone ?? '-' }}</div>
    <div class="contact-item__last-msg">{{ props.chat?.msgList[0]?.text }}</div>
  </div>
</template>

<script setup lang="ts">
import { useChatStore } from '@/stores/ChatStore';
import type { ChatItem } from '@/types/chat';
import { storeToRefs } from 'pinia';

const props = defineProps<{
  chat?: ChatItem
}>()

const chatStore = useChatStore();
const { activeId } = storeToRefs(chatStore);

</script>
<style scoped lang="scss">
.contact-item {
  padding: 5px 10px;
  border-bottom: 1px solid $color-border;
  cursor: pointer;
  transition: .2s ease;

  &--active {
    background-color: $color-secondary;
    cursor: default;
  }

  &:hover {
    background-color: $color-secondary;
  }

  &__name {
    font-weight: bold;
    margin-bottom: 4px;
  }

  &__phone {
    color: $color-text-light;
    margin-bottom: 8px;
  }

  &__last-msg {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    color: $color-text;
  }
}
</style>