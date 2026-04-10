<template>
  <div class="bg-white p-6 rounded-xl border border-gray-200">
    <h3 class="text-lg font-medium text-gray-900 mb-6">Edit your profile</h3>

    <form @submit.prevent="updateProfile" class="space-y-6">
      <!-- Avatar and Basic Info Section -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Avatar Upload -->
        <div class="flex flex-col items-center space-y-3">
          <div class="relative">
            <div
              class="w-32 h-32 rounded-full overflow-hidden bg-gray-100 border-2 border-gray-200 flex items-center justify-center"
            >
              <img
                v-if="previewUrl || tutor.profile?.profile_image"
                :src="previewUrl || tutor.profile?.profile_image"
                alt="Profile"
                class="w-full h-full object-cover"
              />
              <svg
                v-else
                class="w-12 h-12 text-gray-300"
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
            </div>
          </div>
          <div class="text-center space-y-2">
            <label
              class="inline-block px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 cursor-pointer transition"
            >
              <input
                type="file"
                accept="image/*"
                class="hidden"
                @change="handleImageChange"
              />
              Change photo
            </label>
            <button
              v-if="previewUrl || profileImageFile"
              type="button"
              @click="removeImage"
              class="block w-full text-sm text-red-500 hover:text-red-600"
            >
              Remove
            </button>
          </div>
        </div>

        <!-- Name and Price -->
        <div class="lg:col-span-2 space-y-4">
          <div>
            <label
              for="name"
              class="block text-sm font-medium text-gray-700 mb-1"
            >
              Full name
            </label>
            <input
              type="text"
              id="name"
              v-model="local.name"
              placeholder="John Doe"
              class="block w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-main focus:border-transparent transition"
            />
          </div>

          <div>
            <label
              for="price"
              class="block text-sm font-medium text-gray-700 mb-1"
            >
              Price per lesson
            </label>
            <div class="relative">
              <span
                class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium"
                >$</span
              >
              <input
                type="number"
                id="price"
                v-model.number="local.price"
                min="0"
                step="0.01"
                placeholder="25.00"
                class="block w-full pl-8 pr-4 py-2.5 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-main focus:border-transparent transition"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Specialties -->
      <div>
        <label
          for="specialties"
          class="block text-sm font-medium text-gray-700 mb-1"
        >
          Specialties
        </label>
        <input
          type="text"
          id="specialties"
          v-model="local.specialties"
          placeholder="e.g. IELTS, Conversation, Business English"
          class="block w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-main focus:border-transparent transition"
        />
        <p class="mt-1.5 text-xs text-gray-500">Separate with commas</p>
      </div>

      <!-- Languages -->
      <div>
        <label
          for="languages"
          class="block text-sm font-medium text-gray-700 mb-1"
        >
          Languages spoken
        </label>
        <input
          type="text"
          id="languages"
          v-model="local.languages"
          placeholder="e.g. English, French, Spanish"
          class="block w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-main focus:border-transparent transition"
        />
        <p class="mt-1.5 text-xs text-gray-500">Separate with commas</p>
      </div>

      <!-- Bio -->
      <div>
        <label for="bio" class="block text-sm font-medium text-gray-700 mb-1">
          About me
        </label>
        <textarea
          id="bio"
          v-model="local.bio"
          rows="5"
          placeholder="Tell students about your teaching experience, methodology, and what makes you unique..."
          class="block w-full px-4 py-2.5 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-main focus:border-transparent transition resize-none"
        ></textarea>
      </div>

      <!-- Submit Button -->
      <div class="flex justify-end pt-2">
        <button type="submit" :disabled="saving" class="save-btn">
          <Icon
            v-if="saving"
            icon="svg-spinners:ring-resize"
            class="w-5 h-5 mr-2"
          />
          {{ saving ? "Saving..." : "Save changes" }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { useTutorStore } from "~/store/tutor";
import { Icon } from "@iconify/vue";

const tutor = useTutorStore();

const local = ref({
  name: "",
  // timezone removed
  price: 0,
  specialties: "",
  bio: "",
  languages: "",
});

const profileImageFile = ref<File | null>(null);
const previewUrl = ref<string | null>(null);
const saving = ref(false);

// Watch for file changes to create preview URL
watch(profileImageFile, (file) => {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value);
  }
  if (file) {
    previewUrl.value = URL.createObjectURL(file);
  } else {
    previewUrl.value = null;
  }
});

onMounted(async () => {
  await tutor.fetchProfile();
  if (tutor.profile) {
    local.value.name = `${tutor.profile.user?.first_name || ""} ${
      tutor.profile.user?.last_name || ""
    }`.trim();
    local.value.price = tutor.profile.payment_per_hour || 0;
    local.value.specialties = (tutor.profile.subjects || []).join(", ");
    local.value.languages = (tutor.profile.languages || []).join(", ");
    local.value.bio = tutor.profile.bio || "";
  }
});

const handleImageChange = (e: Event) => {
  const el = e.target as HTMLInputElement;
  const f = el.files && el.files[0];
  if (f) profileImageFile.value = f;
};

const removeImage = () => {
  profileImageFile.value = null;
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value);
    previewUrl.value = null;
  }
};

const updateProfile = async () => {
  saving.value = true;
  try {
    const payload: any = {
      first_name: local.value.name.split(" ")[0] || "",
      last_name: local.value.name.split(" ").slice(1).join(" ") || "",
      payment_per_hour: local.value.price,
      subjects: local.value.specialties
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      languages: local.value.languages
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      bio: local.value.bio,
    };
    if (profileImageFile.value) payload.profile_image = profileImageFile.value;

    await tutor.updateProfile(payload);
    alert("Profile updated successfully");
  } catch (err) {
    console.error(err);
    alert("Failed to update profile");
  } finally {
    saving.value = false;
  }
};
</script>

<style scoped>
.save-btn {
  background-color: var(--mainColor);
  transition: var(--transition);
  padding: 12px 32px;
  color: var(--whiteColor);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  border: none;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  min-width: 150px;
}

.save-btn:hover:not(:disabled) {
  background-color: var(--mainColor);
  color: var(--whiteColor);
  box-shadow: 0px 0px 0px 2px var(--whiteColor) inset,
    0px 0px 0px 3px var(--mainColor);
  transform: translateY(-1px);
}

.save-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
