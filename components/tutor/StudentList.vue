<template>
  <div class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
    <div class="flex items-center justify-between mb-6">
      <h3 class="text-lg font-semibold text-gray-900">My Students</h3>
      <span
        v-if="students && students.length > 0"
        class="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm font-medium rounded-full"
      >
        {{ students.length }}
      </span>
    </div>

    <div v-if="loading" class="flex justify-center py-8">
      <Icon icon="svg-spinners:ring-resize" class="w-8 h-8 text-main" />
    </div>

    <div v-else-if="students && students.length > 0" class="space-y-3">
      <div
        v-for="student in students"
        :key="student.id"
        class="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-lg cursor-pointer transition-all border border-transparent hover:border-main group"
        :class="{ 'bg-indigo-50 border-main': activeStudentId === student.id }"
        @click="viewStudent(student.id)"
      >
        <div class="flex items-center flex-1 min-w-0">
          <div class="relative">
            <img
              class="h-14 w-14 rounded-full object-cover border-2 border-white shadow"
              :src="student.avatar"
              :alt="student.name"
            />
            <div
              class="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full"
            ></div>
          </div>
          <div class="ml-4 flex-1 min-w-0">
            <p class="text-base font-semibold text-gray-900 truncate">
              {{ student.name }}
            </p>
            <p class="text-sm text-gray-600 truncate">{{ student.level }}</p>
            <div class="flex items-center space-x-4 mt-1 text-xs text-gray-500">
              <span class="flex items-center">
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {{ student.hoursLearned }}h
              </span>
              <span class="flex items-center">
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
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                {{ student.lessonCount }} lessons
              </span>
            </div>
          </div>
        </div>
        <svg
          class="w-5 h-5 text-gray-400 group-hover:text-main transition"
          :class="{ 'text-main': activeStudentId === student.id }"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>

    <div v-else class="text-center py-12">
      <svg
        class="mx-auto h-16 w-16 text-gray-300"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
      <p class="mt-4 text-gray-500 font-medium">No students yet</p>
      <p class="mt-1 text-sm text-gray-400">
        Students will appear here once they book lessons with you
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from "@iconify/vue";

defineProps({
  students: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  activeStudentId: {
    type: [Number, String],
    default: null,
  },
});

const emit = defineEmits(["view-student"]);

const viewStudent = (studentId: number) => {
  emit("view-student", studentId);
};
</script>

<style scoped></style>
