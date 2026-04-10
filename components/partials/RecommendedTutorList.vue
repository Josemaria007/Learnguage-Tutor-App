<template>
  <section class="mb-6">
    <h2 class="text-lg font-semibold mb-2">Recommended Tutors for {{ answers.language }}</h2>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
      <!-- This is a placeholder for the recommended tutor list -->
      <div v-for="i in 4" :key="i" class="bg-white p-4 rounded shadow">
        <div class="flex flex-col items-center">
          <img src="https://via.placeholder.com/150" alt="Tutor" class="rounded-full w-24 h-24 object-cover mb-4">
          <h3 class="font-semibold text-sm mb-2">Tutor Name</h3>
          <p class="text-sm text-gray-600">{{ answers.language }}</p>
          <button class="default-btn mt-4">View Profile</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps({
  answers: {
    type: Object,
    required: true,
  },
});
</script>

<style scoped>
.default-btn {
  background-color: var(--mainColor);
  -webkit-transition: var(--transition);
  transition: var(--transition);
  padding: 15px 32px;
  color: var(--whiteColor);
  display: inline-block;
  border-radius: 35px;
  position: relative;
  border: none;
  font-size: var(--fontSize);
  font-weight: 300;
  font-size: 18px;
  text-decoration: none;
  cursor: pointer;
}

.default-btn:hover {
  background-color: var(--mainColor);
  color: var(--whiteColor);
  box-shadow: 0px 0px 0px 2.5px var(--whiteColor) inset, 0px 0px 0px 3px var(--mainColor);
}
</style>
