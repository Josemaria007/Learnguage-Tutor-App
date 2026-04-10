<template>
  <div
    class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden sticky top-8"
  >
    <!-- Header -->
    <div
      class="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50"
    >
      <div class="flex items-center gap-3">
        <div class="p-2 bg-green-100 rounded-lg">
          <Icon icon="mdi:email-outline" class="text-xl text-green-600" />
        </div>
        <div>
          <h3 class="text-lg font-semibold text-gray-900">Contact Support</h3>
          <p class="text-sm text-gray-600">We're here to help</p>
        </div>
      </div>
    </div>

    <!-- Form -->
    <form @submit.prevent="submitTicket" class="p-6 space-y-5">
      <!-- Category -->
      <div>
        <label
          for="category"
          class="block text-sm font-semibold text-gray-700 mb-2"
        >
          Category
        </label>
        <div class="relative">
          <Icon
            icon="mdi:tag"
            class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <select
            id="category"
            v-model="ticket.category"
            class="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
            required
          >
            <option value="">Select a category</option>
            <option value="technical">Technical Issue</option>
            <option value="payment">Payment & Earnings</option>
            <option value="student">Student Related</option>
            <option value="account">Account Settings</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <!-- Subject -->
      <div>
        <label
          for="subject"
          class="block text-sm font-semibold text-gray-700 mb-2"
        >
          Subject
        </label>
        <div class="relative">
          <Icon
            icon="mdi:text"
            class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            id="subject"
            v-model="ticket.subject"
            placeholder="Brief description of your issue"
            class="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm"
            required
          />
        </div>
      </div>

      <!-- Description -->
      <div>
        <label
          for="description"
          class="block text-sm font-semibold text-gray-700 mb-2"
        >
          Description
        </label>
        <textarea
          id="description"
          v-model="ticket.description"
          rows="5"
          placeholder="Please provide as much detail as possible..."
          class="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm resize-none"
          required
        ></textarea>
        <p class="text-xs text-gray-500 mt-1">
          {{ ticket.description.length }}/500 characters
        </p>
      </div>

      <!-- Priority -->
      <div>
        <label class="block text-sm font-semibold text-gray-700 mb-3">
          Priority Level
        </label>
        <div class="grid grid-cols-3 gap-2">
          <button
            type="button"
            @click="ticket.priority = 'low'"
            :class="[
              'py-2 px-3 rounded-lg text-xs font-medium border transition-all',
              ticket.priority === 'low'
                ? 'bg-blue-100 text-blue-700 border-blue-300 ring-2 ring-blue-500 ring-opacity-50'
                : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50',
            ]"
          >
            Low
          </button>
          <button
            type="button"
            @click="ticket.priority = 'medium'"
            :class="[
              'py-2 px-3 rounded-lg text-xs font-medium border transition-all',
              ticket.priority === 'medium'
                ? 'bg-amber-100 text-amber-700 border-amber-300 ring-2 ring-amber-500 ring-opacity-50'
                : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50',
            ]"
          >
            Medium
          </button>
          <button
            type="button"
            @click="ticket.priority = 'high'"
            :class="[
              'py-2 px-3 rounded-lg text-xs font-medium border transition-all',
              ticket.priority === 'high'
                ? 'bg-red-100 text-red-700 border-red-300 ring-2 ring-red-500 ring-opacity-50'
                : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50',
            ]"
          >
            High
          </button>
        </div>
      </div>

      <!-- Submit Button -->
      <button
        type="submit"
        :disabled="isSubmitting"
        class="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-3 rounded-lg text-sm font-semibold hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 shadow-lg"
      >
        <Icon v-if="!isSubmitting" icon="mdi:send" class="text-lg" />
        <Icon v-else icon="mdi:loading" class="text-lg animate-spin" />
        {{ isSubmitting ? "Submitting..." : "Submit Ticket" }}
      </button>

      <!-- Response Time Info -->
      <div class="pt-4 border-t border-gray-200">
        <div class="flex items-start gap-2 text-xs text-gray-600">
          <Icon
            icon="mdi:information"
            class="text-blue-500 mt-0.5 flex-shrink-0"
          />
          <p>
            We typically respond within 24 hours. For urgent issues, please mark
            as high priority.
          </p>
        </div>
      </div>
    </form>

    <!-- Success Message -->
    <div
      v-if="showSuccess"
      class="mx-6 mb-6 p-4 bg-green-50 border border-green-200 rounded-lg"
    >
      <div class="flex items-center gap-3">
        <Icon icon="mdi:check-circle" class="text-2xl text-green-600" />
        <div>
          <p class="text-sm font-semibold text-green-900">
            Ticket submitted successfully!
          </p>
          <p class="text-xs text-green-700 mt-1">We'll get back to you soon.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";
import { Icon } from "@iconify/vue";

const ticket = reactive({
  category: "",
  subject: "",
  description: "",
  priority: "medium",
});

const isSubmitting = ref(false);
const showSuccess = ref(false);

const submitTicket = async () => {
  if (!ticket.category || !ticket.subject || !ticket.description) {
    return;
  }

  isSubmitting.value = true;

  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 1500));

  console.log("Submitting ticket:", ticket);
  // TODO: Add actual ticket submission logic here

  isSubmitting.value = false;
  showSuccess.value = true;

  // Reset form after 3 seconds
  setTimeout(() => {
    ticket.category = "";
    ticket.subject = "";
    ticket.description = "";
    ticket.priority = "medium";
    showSuccess.value = false;
  }, 3000);
};
</script>

<style scoped></style>
