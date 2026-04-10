<template>
  <div class="bg-white p-6 rounded-xl border border-gray-200">
    <h3 class="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
    <div class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
      <NuxtLink to="/dashboard/tutor/schedule" class="bg-blue-500 text-white text-center px-4 py-3 rounded-md text-sm font-medium hover:bg-blue-600">
        Set Availability
      </NuxtLink>
      <NuxtLink to="/dashboard/tutor/earnings" class="bg-green-500 text-white text-center px-4 py-3 rounded-md text-sm font-medium hover:bg-green-600">
        Withdraw Earnings
      </NuxtLink>
      <NuxtLink to="/dashboard/tutor/profile" class="bg-indigo-500 text-white text-center px-4 py-3 rounded-md text-sm font-medium hover:bg-indigo-600">
        Edit Profile
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
</style>
