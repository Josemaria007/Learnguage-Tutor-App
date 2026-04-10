<template>
  <div
    class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
  >
    <!-- Header -->
    <div
      class="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-amber-50 to-orange-50"
    >
      <div class="flex items-center gap-3">
        <div class="p-2 bg-amber-100 rounded-lg">
          <Icon icon="mdi:calendar-sync" class="text-xl text-amber-600" />
        </div>
        <div>
          <h3 class="text-lg font-semibold text-gray-900">
            Reschedule a Lesson
          </h3>
          <p class="text-sm text-gray-600">Change date or time</p>
        </div>
      </div>
    </div>

    <!-- Form -->
    <form @submit.prevent="rescheduleLesson" class="p-6">
      <div class="space-y-5">
        <!-- Lesson Selection -->
        <div>
          <label
            for="lesson"
            class="block text-sm font-semibold text-gray-700 mb-2"
          >
            <Icon
              icon="mdi:book-open-variant"
              class="inline mr-1 text-amber-600"
            />
            Select Lesson
          </label>
          <div class="relative">
            <Icon
              icon="mdi:format-list-checkbox"
              class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <select
              id="lesson"
              v-model="selectedLessonId"
              @change="loadLessonDetails"
              class="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-sm"
            >
              <option disabled value="">Select a lesson to reschedule</option>
              <option v-for="l in bookedLessons" :key="l.id" :value="l.id">
                {{ l.studentName }} - {{ formatDate(l.date) }} at
                {{ l.start_time }}
              </option>
            </select>
          </div>
          <p
            v-if="bookedLessons.length === 0"
            class="text-xs text-gray-500 mt-2"
          >
            No booked lessons available to reschedule
          </p>
        </div>

        <!-- New Date & Time (shown when lesson is selected) -->
        <div
          v-if="selectedLesson"
          class="space-y-4 pt-4 border-t border-gray-200"
        >
          <div class="bg-blue-50 border border-blue-100 rounded-lg p-4">
            <div class="flex items-start gap-2 text-sm text-blue-800">
              <Icon
                icon="mdi:information"
                class="text-lg mt-0.5 flex-shrink-0"
              />
              <div>
                <p class="font-medium">Current Schedule:</p>
                <p class="text-xs mt-1">
                  {{ formatDate(selectedLesson.originalDate) }} at
                  {{ selectedLesson.originalTime }}
                </p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <!-- New Date -->
            <div>
              <label
                for="new_date"
                class="block text-sm font-semibold text-gray-700 mb-2"
              >
                <Icon icon="mdi:calendar" class="inline mr-1 text-amber-600" />
                New Date
              </label>
              <div class="relative">
                <Icon
                  icon="mdi:calendar-month"
                  class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
                <input
                  type="date"
                  id="new_date"
                  v-model="selectedLesson.date"
                  :min="today"
                  class="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-sm"
                  required
                />
              </div>
            </div>

            <!-- New Start Time -->
            <div>
              <label
                for="new_start_time"
                class="block text-sm font-semibold text-gray-700 mb-2"
              >
                <Icon
                  icon="mdi:clock-outline"
                  class="inline mr-1 text-amber-600"
                />
                New Time
              </label>
              <div class="relative">
                <Icon
                  icon="mdi:clock"
                  class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
                <input
                  type="time"
                  id="new_start_time"
                  v-model="selectedLesson.startTime"
                  class="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-sm"
                  required
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Submit Button -->
      <div v-if="selectedLesson" class="mt-6 flex gap-3">
        <button
          type="submit"
          :disabled="isRescheduling"
          class="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-3 rounded-lg text-sm font-semibold hover:from-amber-600 hover:to-orange-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 shadow-lg"
        >
          <Icon
            v-if="!isRescheduling"
            icon="mdi:calendar-sync"
            class="text-lg"
          />
          <Icon v-else icon="mdi:loading" class="text-lg animate-spin" />
          {{ isRescheduling ? "Rescheduling..." : "Reschedule Lesson" }}
        </button>
        <button
          type="button"
          @click="cancelReschedule"
          class="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all"
        >
          Cancel
        </button>
      </div>

      <!-- Success Message -->
      <div
        v-if="showSuccess"
        class="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg"
      >
        <div class="flex items-center gap-3">
          <Icon icon="mdi:check-circle" class="text-2xl text-green-600" />
          <div>
            <p class="text-sm font-semibold text-green-900">
              Lesson rescheduled successfully!
            </p>
            <p class="text-xs text-green-700 mt-1">
              The student will be notified of the change.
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
              Error rescheduling lesson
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
const isRescheduling = ref(false);
const showSuccess = ref(false);
const error = ref("");

// Get today's date for min date
const today = computed(() => {
  const date = new Date();
  return date.toISOString().split("T")[0];
});

// Filter to only show booked lessons (not completed/cancelled)
const bookedLessons = computed(() => {
  return (tutorStore.lessons || []).filter(
    (l: any) => l.status === "Booked" || l.status === "accepted"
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

const loadLessonDetails = () => {
  const lesson = tutorStore.lessons.find(
    (l: any) => l.id == selectedLessonId.value
  );
  if (lesson) {
    // Create a copy to avoid modifying the original list directly
    selectedLesson.value = {
      ...lesson,
      originalDate: lesson.date,
      originalTime: lesson.start_time,
      startTime: lesson.start_time,
    };
  }
};

const rescheduleLesson = async () => {
  if (!selectedLesson.value) return;

  isRescheduling.value = true;
  error.value = "";

  try {
    const payload = {
      date: selectedLesson.value.date,
      startTime: selectedLesson.value.startTime,
    };

    await apiRequest.put(`/tutor/lessons/${selectedLesson.value.id}/`, payload);

    // Refresh lessons list
    await tutorStore.fetchSchedule();

    showSuccess.value = true;
    cancelReschedule();

    // Hide success message after 3 seconds
    setTimeout(() => {
      showSuccess.value = false;
    }, 3000);
  } catch (err: any) {
    console.error("Failed to reschedule lesson:", err);
    error.value =
      err.response?.data?.error ||
      "Failed to reschedule lesson. Please try again.";
  } finally {
    isRescheduling.value = false;
  }
};

const cancelReschedule = () => {
  selectedLessonId.value = "";
  selectedLesson.value = null;
  error.value = "";
};
</script>
