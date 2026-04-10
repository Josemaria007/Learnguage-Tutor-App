<template>
  <div
    class="bg-white rounded-xl border border-gray-200 shadow-sm sticky top-6"
  >
    <!-- Header -->
    <div class="p-4 border-b border-gray-200 flex items-center gap-3">
      <div
        class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center"
      >
        <Icon icon="mdi:eye" class="w-5 h-5 text-white" />
      </div>
      <div>
        <h3 class="font-semibold text-gray-900">Student View</h3>
        <p class="text-xs text-gray-500">Live preview</p>
      </div>
    </div>

    <!-- Scrollable Preview Content -->
    <div class="max-h-[calc(100vh-200px)] overflow-y-auto">
      <!-- Tutor Card (as students see it) -->
      <div class="p-6">
        <!-- Avatar and Basic Info -->
        <div class="flex items-start gap-4 mb-4">
          <img
            class="w-20 h-20 rounded-xl object-cover border-2 border-gray-200"
            :src="
              tutor.profile?.profile_image ||
              'https://ui-avatars.com/api/?name=' +
                encodeURIComponent(fullName) +
                '&size=160&background=6366f1&color=fff'
            "
            :alt="fullName"
          />
          <div class="flex-1 min-w-0">
            <h3 class="text-xl font-bold text-gray-900 mb-1">{{ fullName }}</h3>
            <p class="text-sm text-gray-600 mb-2">{{ jobTitle }}</p>
            <div class="flex items-center gap-2 text-sm">
              <span class="inline-flex items-center gap-1 text-amber-600">
                <Icon icon="mdi:star" class="w-4 h-4" />
                <span class="font-semibold">5.0</span>
              </span>
              <span class="text-gray-400">•</span>
              <span class="text-gray-600"
                >{{ experienceYears || 0 }} yrs exp</span
              >
            </div>
          </div>
        </div>

        <!-- Price -->
        <div
          class="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-4 mb-4"
        >
          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-600">Price per hour</span>
            <span class="text-2xl font-bold text-indigo-600"
              >${{ tutor.profile?.payment_per_hour || 0 }}</span
            >
          </div>
        </div>

        <!-- About -->
        <div class="mb-4">
          <h4
            class="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2"
          >
            <Icon icon="mdi:information" class="w-4 h-4 text-indigo-600" />
            About
          </h4>
          <p class="text-sm text-gray-700 leading-relaxed line-clamp-4">
            {{
              tutor.profile?.bio ||
              "No bio added yet. Add your teaching background and experience."
            }}
          </p>
        </div>

        <!-- Specialties -->
        <div v-if="specialties.length > 0" class="mb-4">
          <h4
            class="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2"
          >
            <Icon
              icon="mdi:book-open-variant"
              class="w-4 h-4 text-indigo-600"
            />
            Teaches
          </h4>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="spec in specialties"
              :key="spec"
              class="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium bg-indigo-100 text-indigo-700"
            >
              {{ spec }}
            </span>
          </div>
        </div>

        <!-- Languages -->
        <div v-if="languages.length > 0" class="mb-4">
          <h4
            class="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2"
          >
            <Icon icon="mdi:translate" class="w-4 h-4 text-indigo-600" />
            Speaks
          </h4>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="lang in languages"
              :key="lang"
              class="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-700"
            >
              {{ lang }}
            </span>
          </div>
        </div>

        <!-- Action Button -->
        <button
          class="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
        >
          <Icon icon="mdi:calendar-check" class="w-5 h-5" />
          Book Lesson
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from "vue";
import { Icon } from "@iconify/vue";
import { useTutorStore } from "~/store/tutor";

const tutor = useTutorStore();

onMounted(() => {
  if (!tutor.profile) tutor.fetchProfile();
});

const fullName = computed(() => {
  const firstName = tutor.profile?.user?.first_name || "";
  const lastName = tutor.profile?.user?.last_name || "";
  return `${firstName} ${lastName}`.trim() || "Your Name";
});

const jobTitle = computed(() => {
  const specs = tutor.profile?.subjects || [];
  if (specs.length > 0) {
    return `${specs[0]} Tutor`;
  }
  return "Language Tutor";
});

const experienceYears = computed(() => {
  return tutor.profile?.experience || 0;
});

const specialties = computed(() =>
  (tutor.profile?.subjects || []).map((s: string) => s)
);

const languages = computed(() =>
  (tutor.profile?.languages || []).map((l: string) => l)
);
</script>
