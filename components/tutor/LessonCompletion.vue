<template>
  <div
    class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
  >
    <!-- Header -->
    <div
      class="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50"
    >
      <div class="flex items-center gap-3">
        <div class="p-2 bg-green-100 rounded-lg">
          <Icon icon="mdi:check-circle" class="text-xl text-green-600" />
        </div>
        <div>
          <h3 class="text-lg font-semibold text-gray-900">
            Mark Lesson as Completed
          </h3>
          <p class="text-sm text-gray-600">Update lesson status</p>
        </div>
      </div>
    </div>

    <!-- Form -->
    <form @submit.prevent="markAsCompleted" class="p-6">
      <div class="space-y-5">
        <!-- Lesson Selection -->
        <div>
          <label
            for="lesson-to-complete"
            class="block text-sm font-semibold text-gray-700 mb-2"
          >
            <Icon icon="mdi:book-check" class="inline mr-1 text-green-600" />
            Select Lesson
          </label>
          <div class="relative">
            <Icon
              icon="mdi:format-list-checkbox"
              class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <select
              id="lesson-to-complete"
              v-model="selectedLessonId"
              @change="updateSelectedLesson"
              class="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
            >
              <option disabled value="">
                Select a lesson to mark as completed
              </option>
              <option v-for="l in incompleteLessons" :key="l.id" :value="l.id">
                {{ l.studentName }} - {{ formatDate(l.date) }} at
                {{ l.start_time }}
              </option>
            </select>
          </div>
          <p
            v-if="incompleteLessons.length === 0"
            class="text-xs text-gray-500 mt-2"
          >
            No incomplete lessons to mark as completed
          </p>
        </div>

        <!-- Selected Lesson Info -->
        <div
          v-if="selectedLesson"
          class="p-4 bg-blue-50 border border-blue-100 rounded-lg"
        >
          <div class="flex items-start gap-3">
            <Icon
              icon="mdi:information"
              class="text-xl text-blue-600 mt-0.5 flex-shrink-0"
            />
            <div class="flex-1">
              <p class="text-sm font-medium text-blue-900">Lesson Details:</p>
              <ul class="text-xs text-blue-700 mt-2 space-y-1">
                <li class="flex items-center gap-2">
                  <Icon icon="mdi:account" class="text-sm" />
                  <span>Student: {{ selectedLesson.studentName }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <Icon icon="mdi:calendar" class="text-sm" />
                  <span>Date: {{ formatDate(selectedLesson.date) }}</span>
                </li>
                <li class="flex items-center gap-2">
                  <Icon icon="mdi:clock" class="text-sm" />
                  <span
                    >Time: {{ selectedLesson.start_time }} -
                    {{ selectedLesson.endTime }}</span
                  >
                </li>
                <li class="flex items-center gap-2">
                  <Icon icon="mdi:timer" class="text-sm" />
                  <span>Duration: {{ selectedLesson.duration }} minutes</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Submit Button -->
      <button
        type="submit"
        :disabled="!selectedLessonId || isCompleting"
        class="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-3 rounded-lg text-sm font-semibold hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 shadow-lg"
      >
        <Icon v-if="!isCompleting" icon="mdi:check-circle" class="text-lg" />
        <Icon v-else icon="mdi:loading" class="text-lg animate-spin" />
        {{ isCompleting ? "Marking as Completed..." : "Mark as Completed" }}
      </button>

      <!-- Success Message -->
      <div
        v-if="showSuccess"
        class="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg"
      >
        <div class="flex items-center gap-3">
          <Icon icon="mdi:check-circle" class="text-2xl text-green-600" />
          <div>
            <p class="text-sm font-semibold text-green-900">
              Lesson marked as completed!
            </p>
            <p class="text-xs text-green-700 mt-1">
              The lesson status has been updated successfully.
            </p>
          </div>
        </div>
      </div>

      <!-- Error Message -->
      <div
        v-if="error"
        class="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg"
      >
        <div class="flex items-center gap-3">
          <Icon icon="mdi:alert-circle" class="text-2xl text-red-600" />
          <div>
            <p class="text-sm font-semibold text-red-900">
              Error completing lesson
            </p>
            <p class="text-xs text-red-700 mt-1">{{ error }}</p>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { Icon } from "@iconify/vue";
import { useTutorStore } from "~/store/tutor";
import { apiRequest } from "~/helpers/api-client";

const tutorStore = useTutorStore();

const selectedLessonId = ref("");
const selectedLesson = ref<any>(null);
const isCompleting = ref(false);
const showSuccess = ref(false);
const error = ref("");

// Filter to only show incomplete lessons
const incompleteLessons = computed(() => {
  return (tutorStore.lessons || []).filter(
    (l: any) => l.status !== "Completed" && l.status !== "completed"
  );
});

onMounted(async () => {
  await tutorStore.fetchSchedule();
});

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const updateSelectedLesson = () => {
  const lesson = tutorStore.lessons.find(
    (l: any) => l.id == selectedLessonId.value
  );
  if (lesson) {
    selectedLesson.value = { ...lesson };
  }
};

const markAsCompleted = async () => {
  if (!selectedLessonId.value) return;

  isCompleting.value = true;
  error.value = "";

  try {
    await apiRequest.post(
      `/tutor/lessons/${selectedLessonId.value}/complete/`,
      {}
    );

    // Refresh lessons list
    await tutorStore.fetchSchedule();

    showSuccess.value = true;
    selectedLessonId.value = "";
    selectedLesson.value = null;

    // Hide success message after 3 seconds
    setTimeout(() => {
      showSuccess.value = false;
    }, 3000);
  } catch (err: any) {
    console.error("Failed to mark lesson as completed:", err);
    error.value =
      err.response?.data?.error ||
      "Failed to complete lesson. Please try again.";
  } finally {
    isCompleting.value = false;
  }
};
</script>
