<template>
  <div class="bg-white p-4 h-full">
    <h3 class="text-lg font-medium text-gray-900 mb-4">Messages</h3>
    <div class="space-y-2">
      <div
        v-for="chat in chats"
        :key="chat.id"
        class="flex items-center p-2 rounded-md cursor-pointer hover:bg-gray-100"
        :class="{ 'bg-gray-100': selectedChatId === chat.id }"
        @click="selectChat(chat.id)"
      >
        <div class="flex-shrink-0">
          <img class="h-10 w-10 rounded-full" :src="chat.avatar" alt="Student Avatar" />
        </div>
        <div class="ml-3 flex-1">
          <p class="text-sm font-medium text-gray-900">{{ chat.studentName }}</p>
          <p class="text-sm text-gray-500 truncate">{{ chat.lastMessage }}</p>
        </div>
        <div v-if="chat.unreadCount > 0" class="ml-2">
          <span class="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
            {{ chat.unreadCount }}
          </span>
        </div>
      </div>
    </div>
    <div v-if="!chats || chats.length === 0" class="text-center py-10">
        <p class="text-gray-500">No conversations found.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  chats: {
    type: Array,
    default: () => [],
  },
  selectedChatId: {
    type: Number,
    default: null,
  },
});

const emit = defineEmits(['select-chat']);

const selectChat = (chatId: number) => {
  emit('select-chat', chatId);
};
</script>

<style scoped>
</style>
