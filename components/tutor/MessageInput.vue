<template>
  <div class="bg-white p-4 border-t border-gray-200">
    <div class="flex items-center">
      <input
        type="text"
        v-model="message"
        placeholder="Type a message..."
        class="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        @keyup.enter="sendMessage"
      />
      <button class="ml-3 text-gray-500 hover:text-gray-700">
        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
        </svg>
      </button>
      <button
        @click="sendMessage"
        class="ml-3 bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-600"
      >
        Send
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const message = ref('');
const emit = defineEmits(['send-message']);

const sendMessage = () => {
  if (message.value.trim() === '') return;
  emit('send-message', message.value);
  message.value = '';
};
</script>

<style scoped>
</style>
