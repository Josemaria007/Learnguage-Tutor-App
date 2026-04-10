<template>
  <div class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
    <h3 class="text-lg font-semibold text-gray-900 mb-6 flex items-center">
      <svg
        class="w-6 h-6 mr-2 text-main"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
        />
      </svg>
      Progress Notes
    </h3>

    <!-- Add Note Form -->
    <div class="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
      <label
        for="new-note"
        class="block text-sm font-medium text-gray-700 mb-2"
      >
        Add a new note
      </label>
      <textarea
        id="new-note"
        v-model="newNote"
        rows="4"
        class="w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-main focus:border-transparent resize-none transition"
        placeholder="Record student progress, observations, areas for improvement..."
        :disabled="!student || adding"
      ></textarea>
      <div class="flex justify-end mt-3">
        <button
          @click="addNote"
          :disabled="!newNote.trim() || !student || adding"
          class="inline-flex items-center space-x-2 px-5 py-2.5 bg-main hover:bg-opacity-90 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg text-sm font-medium transition shadow-sm"
        >
          <Icon v-if="adding" icon="svg-spinners:ring-resize" class="w-4 h-4" />
          <svg
            v-else
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 4v16m8-8H4"
            />
          </svg>
          <span>{{ adding ? "Adding..." : "Add Note" }}</span>
        </button>
      </div>
    </div>

    <!-- Notes List -->
    <div>
      <h4
        class="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-4 flex items-center"
      >
        <svg
          class="w-4 h-4 mr-2"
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
        Past Notes
        <span
          v-if="notes && notes.length > 0"
          class="ml-2 px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full"
        >
          {{ notes.length }}
        </span>
      </h4>

      <div v-if="loading" class="flex justify-center py-8">
        <Icon icon="svg-spinners:ring-resize" class="w-8 h-8 text-main" />
      </div>

      <div
        v-else-if="notes && notes.length > 0"
        class="space-y-3 max-h-96 overflow-y-auto pr-2"
      >
        <div
          v-for="note in notes"
          :key="note.id"
          class="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition"
        >
          <p class="text-sm text-gray-800 leading-relaxed">{{ note.text }}</p>
          <div class="flex items-center mt-3 text-xs text-gray-500">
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
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {{ formatDate(note.date) }}
          </div>
        </div>
      </div>

      <div
        v-else
        class="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200"
      >
        <svg
          class="mx-auto h-12 w-12 text-gray-300"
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
        <p class="mt-3 text-gray-500 font-medium">No notes yet</p>
        <p class="mt-1 text-sm text-gray-400">
          {{
            student
              ? "Add your first note above"
              : "Select a student to view and add notes"
          }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Icon } from "@iconify/vue";

const props = defineProps({
  notes: {
    type: Array,
    default: () => [],
  },
  student: {
    type: Object,
    default: null,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  adding: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["add-note"]);

const newNote = ref("");

const addNote = () => {
  if (!newNote.value.trim() || !props.student) return;
  emit("add-note", newNote.value.trim());
  newNote.value = "";
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
</script>

<style scoped>
/* Custom scrollbar for notes list */
.max-h-96::-webkit-scrollbar {
  width: 6px;
}

.max-h-96::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.max-h-96::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 10px;
}

.max-h-96::-webkit-scrollbar-thumb:hover {
  background: #a0aec0;
}
</style>
