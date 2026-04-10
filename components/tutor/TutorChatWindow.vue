<template>
  <div class="bg-white h-full flex flex-col">
    <!-- Chat Header -->
    <div class="p-4 border-b border-gray-200">
      <h3 v-if="studentName" class="text-lg font-medium text-gray-900">{{ studentName }}</h3>
      <h3 v-else class="text-lg font-medium text-gray-500">Select a conversation</h3>
    </div>

    <!-- Messages Area -->
    <div class="flex-1 p-4 overflow-y-auto">
      <div v-if="messages && messages.length > 0">
        <div v-for="message in messages" :key="message.id" class="flex mb-4" :class="{ 'justify-end': message.isSender }">
          <div class="flex items-end" :class="{ 'flex-row-reverse': message.isSender }">
            <div class="flex-shrink-0">
              <img class="h-8 w-8 rounded-full" :src="message.avatar" alt="Avatar" />
            </div>
            <div class="mx-3">
              <div
                class="p-3 rounded-lg"
                :class="{ 'bg-blue-500 text-white': message.isSender, 'bg-gray-200 text-gray-800': !message.isSender }"
              >
                <p>{{ message.text }}</p>
              </div>
              <p class="mt-1 text-xs text-gray-400">{{ message.timestamp }}</p>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="text-center py-10">
          <p class="text-gray-500">No messages in this conversation yet.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  studentName: {
    type: String,
    default: '',
  },
  messages: {
    type: Array,
    default: () => [],
  },
});
</script>

<style scoped>
</style>
