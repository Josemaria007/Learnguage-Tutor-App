<template>
  <div class="bg-white p-6 rounded-lg shadow-sm">
    <h2 class="text-2xl font-bold text-center mb-8">What is your age group?</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div
        v-for="option in ageGroupOptions"
        :key="option.value"
        @click="selectOption(option.value)"
        :class="{
          'border-main': questionnaireStore.answers.ageGroup === option.value,
        }"
        class="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ease-in-out hover:border-main"
      >
        <div class="text-lg font-medium">{{ option.label }}</div>
      </div>
    </div>
    <div class="flex justify-between mt-8">
      <button
        @click="$emit('back')"
        class="bg-gray-200 text-gray-800 font-light py-2 px-6 rounded-full transition hover:bg-gray-300"
      >
        Back
      </button>
      <button
        @click="$emit('next')"
        :disabled="!questionnaireStore.answers.ageGroup"
        class="default-btn !font-light !rounded-full"
      >
        Next
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useQuestionnaireStore } from "~/store/questionnaire";

const questionnaireStore = useQuestionnaireStore();

const ageGroupOptions = [
  { label: "3-6", value: "3-6" },
  { label: "8-10", value: "8-10" },
  { label: "11-15", value: "11-15" },
  { label: "16-20", value: "16-20" },
  { label: "21+", value: "21+" },
];

const selectOption = (value: string) => {
  questionnaireStore.setAgeGroup(value);
};
</script>
