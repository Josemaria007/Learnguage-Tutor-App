<template>
  <div class="bg-white p-6 rounded-xl border border-gray-200">
    <h3 class="text-lg font-medium text-gray-900 mb-4">
      Upload Teaching Intro Video
    </h3>
    <div class="flex items-center justify-center w-full">
      <label
        for="dropzone-file"
        class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
      >
        <div class="flex flex-col items-center justify-center pt-5 pb-6">
          <svg
            class="w-10 h-10 mb-3 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M7 16a4 4 0 01-4-4V6a4 4 0 014-4h10a4 4 0 014 4v6a4 4 0 01-4 4H7z"
            ></path>
          </svg>
          <p class="mb-2 text-sm text-gray-500">
            <span class="font-semibold">Click to upload</span> or drag and drop
          </p>
          <p class="text-xs text-gray-500">MP4, MOV, AVI (MAX. 50MB)</p>
        </div>
        <input
          id="dropzone-file"
          type="file"
          class="hidden"
          @change="handleFileUpload"
          accept="video/*"
        />
      </label>
    </div>
    <div v-if="fileName" class="mt-4 text-sm text-gray-600">
      Selected file: {{ fileName }}
    </div>
    <button
      v-if="fileName"
      @click="uploadVideo"
      class="mt-4 w-full bg-green-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-600"
    >
      Upload Video
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useTutorStore } from "~/store/tutor";

const tutor = useTutorStore();

const fileName = ref("");
const file = ref<File | null>(null);

const handleFileUpload = (event: Event) => {
  const el = event.target as HTMLInputElement;
  const selectedFile = el.files && el.files[0];
  if (selectedFile) {
    fileName.value = selectedFile.name;
    file.value = selectedFile;
  }
};

const uploadVideo = async () => {
  if (!file.value) {
    alert("Please select a video file first.");
    return;
  }
  try {
    await tutor.updateProfile({ intro_video: file.value });
    alert("Video uploaded successfully");
  } catch (err) {
    console.error(err);
    alert("Video upload failed");
  }
};
</script>

<style scoped></style>
