<template>
  <div class="space-y-2 pt-3">
    <label
        v-for="option in options"
        :key="option.value"
        class="flex items-center cursor-pointer"
    >
      <input
          type="radio"
          :value="option.value"
          :checked="modelValue === option.value"
          @change="$emit('update:modelValue', option.value)"
          class="form-radio text-main h-4 w-4 sm:h-5 sm:w-5"
      />
      <span class="ml-2 text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-main">
        {{ option.label }}
      </span>
    </label>
  </div>
</template>

<script lang="ts">
interface Option {
  value: string;
  label: string;
}
export default {
  name: "RadioButtonGroup",
  props: {
    modelValue: {
      type: String,
      required: true,
    },
    options: {
      type: Array as PropType<Option[]>,
      required: true,
      default: () => [],
    },
  },
  emits: ["update:modelValue"],
};
</script>

<style scoped>
.form-radio {
  accent-color: var(--mainColor);
}
</style>
