<template>
  <!-- Backdrop -->
  <Transition name="fade">
    <div
      v-if="show"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-md p-2 sm:p-4"
      @click.self="close"
    >
      <!-- Modal Container -->
      <Transition name="scale">
        <div
          v-if="show"
          class="relative w-full max-w-[95vw] sm:max-w-md md:max-w-lg bg-white rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[95vh] flex flex-col"
        >
          <!-- Header -->
          <div
            class="bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-4 sm:px-6 sm:py-5 flex-shrink-0"
          >
            <div class="flex items-center gap-2 sm:gap-3 pr-8">
              <div
                class="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0"
              >
                <Icon
                  icon="mdi:account-group"
                  class="w-5 h-5 sm:w-6 sm:h-6 text-white"
                />
              </div>
              <div class="min-w-0">
                <h3 class="text-lg sm:text-2xl font-bold text-white truncate">
                  Enrolled Students
                </h3>
                <p class="text-indigo-100 text-xs sm:text-sm">
                  {{ students?.length || 0 }}
                  {{ students?.length === 1 ? "student" : "students" }} in this
                  class
                </p>
              </div>
            </div>

            <!-- Close Button -->
            <button
              @click="close"
              class="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-colors group"
              aria-label="Close modal"
            >
              <Icon
                icon="mdi:close"
                class="w-5 h-5 text-white group-hover:scale-110 transition-transform"
              />
            </button>
          </div>

          <!-- Content -->
          <div class="p-4 sm:p-6 overflow-y-auto flex-1">
            <ul
              class="space-y-2 sm:space-y-3"
              v-if="students && students.length > 0"
            >
              <li
                v-for="student in students"
                :key="student.id"
                class="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg sm:rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200"
              >
                <div
                  class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 sm:p-4"
                >
                  <div class="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                    <!-- Avatar -->
                    <div
                      class="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center flex-shrink-0"
                    >
                      <Icon
                        icon="mdi:account"
                        class="w-5 h-5 text-indigo-600"
                      />
                    </div>

                    <!-- Student Info -->
                    <div class="min-w-0 flex-1">
                      <p
                        class="font-semibold text-gray-900 text-sm sm:text-base truncate"
                      >
                        {{ student.first_name }} {{ student.last_name }}
                      </p>
                      <p
                        v-if="student.email"
                        class="text-xs sm:text-sm text-gray-600 truncate"
                      >
                        {{ student.email }}
                      </p>
                    </div>
                  </div>

                  <!-- Remove Button (only show if more than one student) -->
                  <button
                    v-if="students && students.length > 1"
                    @click="removeStudent(student.id)"
                    class="w-full sm:w-auto px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-red-600 bg-red-50 rounded-lg hover:bg-red-100 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-red-500 transition-all flex items-center justify-center gap-1.5 sm:gap-2 group flex-shrink-0"
                  >
                    <Icon
                      icon="mdi:account-remove"
                      class="w-4 h-4 group-hover:scale-110 transition-transform"
                    />
                    Remove
                  </button>
                </div>
              </li>
            </ul>

            <!-- Empty State -->
            <div v-else class="text-center py-8 sm:py-12">
              <div
                class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mx-auto mb-3 sm:mb-4"
              >
                <Icon
                  icon="mdi:account-off"
                  class="w-8 h-8 sm:w-10 sm:h-10 text-gray-400"
                />
              </div>
              <p class="text-gray-600 font-medium mb-1 text-sm sm:text-base">
                No students enrolled yet
              </p>
              <p class="text-xs sm:text-sm text-gray-500 px-4">
                Students will appear here once they enroll
              </p>
            </div>
          </div>

          <!-- Footer -->
          <div
            class="px-4 py-3 sm:px-6 sm:py-4 bg-gray-50 border-t border-gray-200 flex-shrink-0"
          >
            <button
              @click="close"
              class="w-full px-4 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-gray-600 to-gray-700 rounded-lg sm:rounded-xl shadow-md hover:from-gray-700 hover:to-gray-800 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all flex items-center justify-center gap-2"
            >
              <Icon icon="mdi:check" class="w-4 h-4 sm:w-5 sm:h-5" />
              Done
            </button>
          </div>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from "vue";
import { Icon } from "@iconify/vue";

interface Student {
  id: string;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
}

const props = defineProps({
  show: Boolean,
  students: Array as () => Student[],
});

const emit = defineEmits(["close", "remove-student"]);

const close = () => {
  emit("close");
};

const removeStudent = (studentId: string) => {
  if (confirm("Are you sure you want to remove this student?")) {
    emit("remove-student", studentId);
  }
};
</script>

<style scoped>
/* Fade transition for backdrop */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Scale transition for modal */
.scale-enter-active,
.scale-leave-active {
  transition: all 0.3s ease;
}

.scale-enter-from,
.scale-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>
