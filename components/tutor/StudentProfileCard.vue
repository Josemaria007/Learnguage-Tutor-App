<template>
  <div class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
    <div v-if="student">
      <!-- Student Header -->
      <div
        class="flex items-start justify-between mb-6 pb-6 border-b border-gray-100"
      >
        <div class="flex items-center">
          <img
            class="h-20 w-20 rounded-full object-cover border-2 border-indigo-100 shadow-md"
            :src="student.avatar"
            :alt="student.name"
          />
          <div class="ml-5">
            <h3 class="text-2xl font-bold text-gray-900">{{ student.name }}</h3>
            <p class="text-sm text-gray-600 mt-1">{{ student.level }}</p>
            <p
              v-if="student.email"
              class="text-xs text-gray-500 mt-1 flex items-center"
            >
              <svg
                class="w-4 h-4 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              {{ student.email }}
            </p>
          </div>
        </div>
      </div>

      <!-- Statistics Grid -->
      <div class="grid grid-cols-2 gap-4 mb-6">
        <div
          class="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-100"
        >
          <div class="flex items-center justify-between">
            <div>
              <p
                class="text-sm font-medium text-blue-600 uppercase tracking-wide"
              >
                Lessons
              </p>
              <p class="text-3xl font-bold text-blue-900 mt-1">
                {{ student.lessonCount }}
              </p>
            </div>
            <svg
              class="w-10 h-10 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <p class="text-xs text-blue-600 mt-2">Completed</p>
        </div>

        <div
          class="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-xl border border-green-100"
        >
          <div class="flex items-center justify-between">
            <div>
              <p
                class="text-sm font-medium text-green-600 uppercase tracking-wide"
              >
                Hours
              </p>
              <p class="text-3xl font-bold text-green-900 mt-1">
                {{ student.hoursLearned }}
              </p>
            </div>
            <svg
              class="w-10 h-10 text-green-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p class="text-xs text-green-600 mt-2">Learned</p>
        </div>
      </div>

      <!-- Student Availability Preferences -->
      <div
        v-if="availability && availability.length > 0"
        class="mb-6 bg-gradient-to-br from-amber-50 to-orange-50 p-5 rounded-xl border border-amber-100"
      >
        <h4
          class="text-sm font-semibold text-amber-900 uppercase tracking-wide mb-3 flex items-center"
        >
          <svg
            class="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Preferred Availability
        </h4>
        <p class="text-xs text-amber-700 mb-3">
          Time slots this student indicated when signing up
        </p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="(slot, index) in formattedAvailability"
            :key="index"
            class="px-3 py-1.5 bg-white text-amber-800 text-xs font-medium rounded-full border border-amber-200 shadow-sm"
          >
            {{ slot }}
          </span>
        </div>
      </div>

      <!-- Action Buttons -->
      <div>
        <h4
          class="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-3 flex items-center"
        >
          <svg
            class="w-5 h-5 mr-2 text-main"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
          Quick Actions
        </h4>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            class="action-btn bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            Send Reminder
          </button>
          <button
            class="action-btn bg-green-50 text-green-700 hover:bg-green-100 border-green-200"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
            Recommend Lesson
          </button>
          <button
            class="action-btn bg-purple-50 text-purple-700 hover:bg-purple-100 border-purple-200"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            Share Material
          </button>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-16">
      <svg
        class="mx-auto h-20 w-20 text-gray-300"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
      <p class="mt-4 text-gray-500 font-medium">Select a student</p>
      <p class="mt-1 text-sm text-gray-400">
        Choose a student from the list to view their profile
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { apiRequest } from "~/helpers/api-client";

const props = defineProps({
  student: {
    type: Object,
    default: null,
  },
});

const availability = ref<string[]>([]);

// Format availability from "Wednesday-7" to "Wednesday at 7:00 AM"
const formattedAvailability = computed(() => {
  return availability.value.map((slot) => {
    const [day, hour] = slot.split("-");
    const hourNum = parseInt(hour);
    const ampm = hourNum >= 12 ? "PM" : "AM";
    const displayHour =
      hourNum > 12 ? hourNum - 12 : hourNum === 0 ? 12 : hourNum;
    return `${day} at ${displayHour}:00 ${ampm}`;
  });
});

// Fetch student availability when student changes
watch(
  () => props.student,
  async (newStudent) => {
    if (newStudent && newStudent.id) {
      try {
        const response = await apiRequest.get(
          `/api/tutor/students/${newStudent.id}/availability/`
        );
        availability.value = response.data.availability || [];
      } catch (error) {
        console.error("Failed to fetch student availability:", error);
        availability.value = [];
      }
    } else {
      availability.value = [];
    }
  },
  { immediate: true }
);
</script>

<style scoped>
.action-btn {
  @apply flex items-center justify-center space-x-2 px-4 py-3 rounded-lg text-sm font-medium transition border;
}
</style>
