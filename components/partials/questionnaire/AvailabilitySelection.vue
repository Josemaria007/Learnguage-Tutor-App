<template>
  <div class="bg-white p-8 rounded-lg shadow-sm">
    <h2 class="text-2xl font-bold mb-8 text-black">Availability Selection</h2>
    <DayCalendar3
      @slot-selection-changed="handleSlotSelection"
      :initial-selected-slots="initialSlots"
    />
    <div class="flex justify-between mt-8">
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
import { ref, computed } from "vue";
import { useQuestionnaireStore } from "~/store/questionnaire";
import DayCalendar3 from "~/components/DayCalendar3.vue";

const questionnaireStore = useQuestionnaireStore();
const emit = defineEmits(["next", "back"]);

const handleSlotSelection = (selection: { selectedSlots: string[] }) => {
  const days: string[] = [];
  const times: string[] = [];
  selection.selectedSlots.forEach((slot) => {
    const [day, time] = slot.split("-");
    if (!days.includes(day)) {
      days.push(day);
    }
    times.push(`${day}-${time}`);
  });
  questionnaireStore.setAvailability({ days, times });
};

const initialSlots = computed(() => {
  const slots: string[] = [];
  questionnaireStore.answers.availability.times.forEach((time) => {
    slots.push(time);
  });
  return slots;
});

const next = () => {
  emit("next");
};
</script>
