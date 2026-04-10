<template>
  <select
      :id="id"
      :value="modelValue"
      @change="$emit('update:modelValue', $event.target.value)"
      class="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold w-full border-none outline-none bg-transparent text-main"
  >
    <option value="">{{ placeholder }}</option>
    <option
        v-for="option in options"
        :key="option.value"
        :value="option.value"
    >
      {{ option.label }}
    </option>
  </select>
</template>

<script lang="ts">
interface Option {
  value: string;
  label: string;
}
export default {
  name: "SelectDropdown",
  props: {
    id: {
      type: String,
      required: true,
    },
    modelValue: {
      type: String,
      required: true,
    },
    options: {
      type: Array as PropType<Option[]>,
      required: true,
      default: () => [],
    },
    placeholder: {
      type: String,
      default: "Select an option",
    },
  },
  emits: ["update:modelValue"],
};
</script>
