<template>
  <div
    class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
  >
    <!-- Header -->
    <div
      class="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50"
    >
      <div class="flex items-center gap-3">
        <div class="p-2 bg-blue-100 rounded-lg">
          <Icon icon="mdi:calendar-plus" class="text-xl text-blue-600" />
        </div>
        <div>
          <h3 class="text-lg font-semibold text-gray-900">
            Create a New Lesson
          </h3>
          <p class="text-sm text-gray-600">
            Schedule a lesson with your student
          </p>
        </div>
      </div>
    </div>

    <!-- Form -->
    <form @submit.prevent="createLesson" class="p-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <!-- Student Selection -->
        <div class="sm:col-span-2">
          <label
            for="student"
            class="block text-sm font-semibold text-gray-700 mb-2"
          >
            <Icon icon="mdi:account" class="inline mr-1 text-indigo-600" />
            Student
          </label>
          <div class="relative">
            <Icon
              icon="mdi:account-circle"
              class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <select
              id="student"
              v-model="lesson.studentId"
              class="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              required
            >
              <option disabled value="">Select a student</option>
              <option
                v-for="student in tutorStore.students"
                :key="student.id"
                :value="student.id"
              >
                {{ student.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- Date -->
        <div>
          <label
            for="date"
            class="block text-sm font-semibold text-gray-700 mb-2"
          >
            <Icon icon="mdi:calendar" class="inline mr-1 text-indigo-600" />
            Date
          </label>
          <div class="relative">
            <Icon
              icon="mdi:calendar-month"
              class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="date"
              id="date"
              v-model="lesson.date"
              :min="today"
              class="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              required
            />
          </div>
        </div>

        <!-- Start Time -->
        <div>
          <label
            for="start_time"
            class="block text-sm font-semibold text-gray-700 mb-2"
          >
            <Icon
              icon="mdi:clock-outline"
              class="inline mr-1 text-indigo-600"
            />
            Start Time
          </label>
          <div class="relative">
            <Icon
              icon="mdi:clock"
              class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="time"
              id="start_time"
              v-model="lesson.startTime"
              class="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              required
            />
          </div>
        </div>

        <!-- Duration -->
        <div class="sm:col-span-2">
          <label
            for="duration"
            class="block text-sm font-semibold text-gray-700 mb-2"
          >
            <Icon
              icon="mdi:timer-outline"
              class="inline mr-1 text-indigo-600"
            />
            Duration
          </label>
          <div class="grid grid-cols-4 gap-2">
            <button
              v-for="dur in [30, 45, 60, 90]"
              :key="dur"
              type="button"
              @click="lesson.duration = dur"
              :class="[
                'py-2.5 px-3 rounded-lg text-sm font-medium border transition-all',
                lesson.duration === dur
                  ? 'bg-blue-100 text-blue-700 border-blue-300 ring-2 ring-blue-500 ring-opacity-50'
                  : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50',
              ]"
            >
              {{ dur }} min
            </button>
          </div>
        </div>
      </div>

      <!-- Submit Button -->
      <div class="mt-6 flex gap-3">
        <button
          type="submit"
          :disabled="
            isCreating || !lesson.studentId || !lesson.date || !lesson.startTime
          "
          class="flex-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-3 rounded-lg text-sm font-semibold hover:from-blue-600 hover:to-indigo-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 shadow-lg"
        >
          <Icon v-if="!isCreating" icon="mdi:plus-circle" class="text-lg" />
          <Icon v-else icon="mdi:loading" class="text-lg animate-spin" />
          {{ isCreating ? "Creating..." : "Create Lesson" }}
        </button>
        <button
          v-if="lesson.studentId || lesson.date || lesson.startTime"
          type="button"
          @click="resetForm"
          class="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all"
        >
          Clear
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
              Lesson created successfully!
            </p>
            <p class="text-xs text-green-700 mt-1">
              The student will be notified.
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
              Error creating lesson
            </p>
            <p class="text-xs text-red-700 mt-1">{{ error }}</p>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from "vue";
import { Icon } from "@iconify/vue";
import { useTutorStore } from "~/store/tutor";
import { apiRequest } from "~/helpers/api-client";

const tutorStore = useTutorStore();

const lesson = reactive({
  studentId: "",
  date: "",
  startTime: "",
  duration: 60,
});

const isCreating = ref(false);
const showSuccess = ref(false);
const error = ref("");

// Get today's date for min date
const today = computed(() => {
  const date = new Date();
  return date.toISOString().split("T")[0];
});

onMounted(async () => {
  await tutorStore.fetchStudents();
});

const createLesson = async () => {
  if (!lesson.studentId || !lesson.date || !lesson.startTime) {
    return;
  }

  isCreating.value = true;
  error.value = "";

  try {
    const payload = {
      studentId: lesson.studentId,
      date: lesson.date,
      startTime: lesson.startTime,
      duration: lesson.duration,
    };

    await apiRequest.post("/api/tutor/lessons/", payload);

    // Refresh lessons list
    await tutorStore.fetchSchedule();

    showSuccess.value = true;
    resetForm();

    // Hide success message after 3 seconds
    setTimeout(() => {
      showSuccess.value = false;
    }, 3000);
  } catch (err: any) {
    console.error("Failed to create lesson:", err);
    error.value =
      err.response?.data?.error || "Failed to create lesson. Please try again.";
  } finally {
    isCreating.value = false;
  }
};

const resetForm = () => {
  lesson.studentId = "";
  lesson.date = "";
  lesson.startTime = "";
  lesson.duration = 60;
  error.value = "";
};
</script>
