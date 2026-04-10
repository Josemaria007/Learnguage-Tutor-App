<template>
  <div class="bg-white p-6 rounded-xl border border-gray-200">
    <h3 class="text-lg font-medium text-gray-900 mb-4">Manage Availability</h3>

    <!-- Add Availability Form -->
    <div class="mb-6">
      <h4 class="text-md font-medium text-gray-800 mb-2">Add New Slot</h4>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label for="date" class="block text-sm font-medium text-gray-700">Date</label>
          <input type="date" id="date" v-model="newSlot.date" class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
        </div>
        <div>
          <label for="start_time" class="block text-sm font-medium text-gray-700">Start Time</label>
          <input type="time" id="start_time" v-model="newSlot.startTime" class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
        </div>
        <div>
          <label for="end_time" class="block text-sm font-medium text-gray-700">End Time</label>
          <input type="time" id="end_time" v-model="newSlot.endTime" class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
        </div>
      </div>
      <button @click="addAvailability" class="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-600">
        Add Availability
      </button>
    </div>

    <!-- Existing Availability -->
    <div>
      <h4 class="text-md font-medium text-gray-800 mb-2">Your Available Slots</h4>
      <ul class="divide-y divide-gray-200">
        <li v-for="slot in availableSlots" :key="slot.id" class="py-3 flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-900">{{ slot.start.split(' ')[0] }}</p>
            <p class="text-sm text-gray-500">{{ slot.start.split(' ')[1] }} - {{ slot.end.split(' ')[1] }}</p>
          </div>
          <button @click="removeAvailability(slot.id)" class="text-red-500 hover:text-red-700">
            Remove
          </button>
        </li>
      </ul>
       <div v-if="!availableSlots || availableSlots.length === 0" class="text-center py-4">
        <p class="text-gray-500">You have no upcoming availability.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';

const props = defineProps({
  availableSlots: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(['add-availability', 'remove-availability']);

const newSlot = reactive({
  date: '',
  startTime: '',
  endTime: '',
});

const addAvailability = () => {
  if (!newSlot.date || !newSlot.startTime || !newSlot.endTime) return;
  const slot = {
      start: `${newSlot.date} ${newSlot.startTime}`,
      end: `${newSlot.date} ${newSlot.endTime}`,
  };
  emit('add-availability', slot);
  // Reset form
  newSlot.date = '';
  newSlot.startTime = '';
  newSlot.endTime = '';
};

const removeAvailability = (id: number) => {
  emit('remove-availability', id);
};
</script>

<style scoped>
</style>
