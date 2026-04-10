<template>
  <div
    class="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl shadow-lg overflow-hidden"
  >
    <div class="p-6 sm:p-8">
      <div class="flex items-start gap-4">
        <div class="flex-shrink-0">
          <div class="p-3 bg-white bg-opacity-20 rounded-lg backdrop-blur-sm">
            <Icon icon="mdi:school" class="text-4xl text-white" />
          </div>
        </div>
        <div class="flex-1 text-white">
          <h3 class="text-xl font-bold mb-2">Tutor Training Program</h3>
          <p class="text-indigo-100 text-sm leading-relaxed mb-4">
            Elevate your teaching skills with our comprehensive training
            program. Learn best practices, platform features, and proven
            strategies to help your students succeed.
          </p>

          <!-- Benefits -->
          <div class="space-y-2 mb-6">
            <div class="flex items-center gap-2 text-sm text-indigo-100">
              <Icon icon="mdi:check-circle" class="text-lg" />
              <span>Interactive training modules</span>
            </div>
            <div class="flex items-center gap-2 text-sm text-indigo-100">
              <Icon icon="mdi:check-circle" class="text-lg" />
              <span>Certificate of completion</span>
            </div>
            <div class="flex items-center gap-2 text-sm text-indigo-100">
              <Icon icon="mdi:check-circle" class="text-lg" />
              <span>Access to teaching resources</span>
            </div>
          </div>

          <a
            href="https://forms.gle/nxUxCgTaURwnwUBcA"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-6 py-3 bg-white text-indigo-700 text-sm font-semibold rounded-lg shadow-lg hover:bg-indigo-50 transition-all transform hover:scale-105"
          >
            <Icon icon="mdi:account-school" class="text-xl" />
            Register Now
            <Icon icon="mdi:arrow-right" class="text-xl" />
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from "@iconify/vue";
</script>
