<template>
  <div class="bg-white p-6 rounded-xl border border-gray-200">
    <div class="flex items-center">
      <div class="flex-shrink-0 bg-indigo-500 rounded-md p-3">
        <slot name="icon"></slot>
      </div>
      <div class="ml-5 w-0 flex-1">
        <dt class="text-sm font-medium text-gray-500 truncate">
          {{ title }}
        </dt>
        <dd class="flex items-baseline">
          <p class="text-2xl font-semibold text-gray-900">
            {{ value }}
          </p>
        </dd>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  title: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
});
</script>

<style scoped>
</style>
