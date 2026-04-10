<template>
  <div class="bg-white p-6 rounded-xl border border-gray-200">
    <h3 class="text-lg font-medium text-gray-900 mb-4">Today's Schedule</h3>
    <ul class="divide-y divide-gray-200">
      <li v-for="lesson in lessons" :key="lesson.id" class="py-4 flex items-center justify-between">
        <div>
          <p class="text-sm font-semibold text-gray-900">{{ lesson.time }} - {{ lesson.studentName }}</p>
          <p class="text-sm text-gray-500">{{ lesson.status }}</p>
        </div>
        <div>
          <button v-if="lesson.status === 'Booked'" class="bg-green-500 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-green-600">
            Join Lesson
          </button>
          <button v-if="lesson.status === 'Booked'" class="ml-2 bg-blue-500 text-white px-3 py-1 rounded-md text-sm font-medium hover:bg-blue-600">
            Mark Complete
          </button>
          <span v-if="lesson.status === 'Pending'" class="text-yellow-500 text-sm font-medium">Pending</span>
        </div>
      </li>
    </ul>
    <div v-if="!lessons || lessons.length === 0" class="text-center py-4">
      <p class="text-gray-500">No lessons scheduled for today.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  lessons: {
    type: Array,
    default: () => [],
  },
});
</script>

<style scoped>
</style>
