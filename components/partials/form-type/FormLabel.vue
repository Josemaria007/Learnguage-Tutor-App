<template>
  <label
      :for="forId"
      class="block text-gray-700 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-[900]"
  >
    {{ label }} <span v-if="isRequired" class="text-main">*</span>
  </label>
</template>

<script lang="ts">
export default {
  name: "FormLabel",
  props: {
    label: {
      type: String,
      required: true,
    },
    forId: {
      type: String,
      required: true,
    },
    isRequired: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
