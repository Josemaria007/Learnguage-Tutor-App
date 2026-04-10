<template>
  <div class="bg-white p-6 rounded-lg shadow-sm">
    <h2 class="text-xl font-bold mb-2 text-gray-900">
      Learning Goal Selection
    </h2>
    <p class="text-base text-gray-500 mb-6">Select all that apply.</p>
    <div class="flex flex-col gap-3 mb-6">
      <div
        v-for="goal in learningGoals"
        :key="goal.id"
        class="flex flex-col gap-1"
      >
        <div
          class="flex items-center gap-2 p-2 rounded hover:bg-gray-100 transition cursor-pointer"
        >
          <input
            type="checkbox"
            :id="goal.id"
            :value="goal.id"
            v-model="selectedGoals"
            @change="handleParentChange(goal, $event)"
            class="w-4 h-4 accent-purple-600 cursor-pointer"
          />
          <label
            :for="goal.id"
            class="text-base text-gray-900 cursor-pointer"
            >{{ goal.label }}</label
          >
        </div>
        <div v-if="goal.subselections" class="flex flex-col gap-1 ml-8 mt-1">
          <div
            v-for="sub in goal.subselections"
            :key="sub.id"
            class="flex items-center gap-2 p-1 rounded hover:bg-gray-100 transition cursor-pointer"
          >
            <input
              type="checkbox"
              :id="sub.id"
              :value="sub.id"
              v-model="selectedGoals"
              @change="handleChildChange(goal)"
              class="w-4 h-4 accent-purple-600 cursor-pointer"
            />
            <label :for="sub.id" class="text-sm text-gray-600 cursor-pointer">{{
              sub.label
            }}</label>
          </div>
        </div>
      </div>
    </div>
    <div class="flex justify-between mt-6">
      <button
        @click="$emit('back')"
        class="bg-gray-200 text-gray-800 font-light py-2 px-6 rounded-full transition hover:bg-gray-300"
      >
        Back
      </button>
      <button @click="next" class="default-btn !font-light !rounded-full">
        Next
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { useQuestionnaireStore } from "~/store/questionnaire";

type Subselection = { id: string; label: string };
type Goal = {
  id: string;
  label: string;
  subselections?: Subselection[];
};

const questionnaireStore = useQuestionnaireStore();
const emit = defineEmits<{ (e: "next"): void; (e: "back"): void }>();

const learningGoals: Goal[] = [
  { id: "career", label: "Career & Business" },
  { id: "kids", label: "Lessons for Kids" },
  { id: "exams", label: "Exams & Coursework" },
  { id: "culture", label: "Culture, Travel & Hobby" },
  {
    id: "delf",
    label: "DELF",
    subselections: [
      { id: "a1", label: "A1" },
      { id: "a2", label: "A2" },
      { id: "b1", label: "B1" },
      { id: "b2", label: "B2" },
    ],
  },
  {
    id: "dalf",
    label: "DALF",
    subselections: [
      { id: "c1", label: "C1" },
      { id: "c2", label: "C2" },
    ],
  },
  { id: "tef", label: "TEF" },
  { id: "tcf", label: "TCF" },
  { id: "other", label: "Other" },
];

const selectedGoals = ref<string[]>([
  ...questionnaireStore.answers.learningGoals,
]);

const handleParentChange = (goal: Goal, event: Event) => {
  if (goal.subselections) {
    const target = event.target as HTMLInputElement;
    if (target.checked) {
      goal.subselections.forEach((sub: Subselection) => {
        if (!selectedGoals.value.includes(sub.id)) {
          selectedGoals.value.push(sub.id);
        }
      });
    } else {
      goal.subselections.forEach((sub: Subselection) => {
        const index = selectedGoals.value.indexOf(sub.id);
        if (index > -1) {
          selectedGoals.value.splice(index, 1);
        }
      });
    }
  }
};

const handleChildChange = (parentGoal: Goal) => {
  if (parentGoal.subselections) {
    const someChildrenSelected = parentGoal.subselections.some(
      (sub: Subselection) => selectedGoals.value.includes(sub.id)
    );
    if (someChildrenSelected) {
      if (!selectedGoals.value.includes(parentGoal.id)) {
        selectedGoals.value.push(parentGoal.id);
      }
    } else {
      const index = selectedGoals.value.indexOf(parentGoal.id);
      if (index > -1) {
        selectedGoals.value.splice(index, 1);
      }
    }
  }
};

const next = () => {
  questionnaireStore.setLearningGoals(selectedGoals.value);
  emit("next");
};
</script>
