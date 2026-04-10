<template>
  <div
    class="flex flex-col md:flex-row w-full bg-white rounded-lg shadow-lg overflow-hidden lg:h-[90vh]"
  >
    <!-- Info Section -->
    <div class="p-8 md:w-1/2 flex flex-col justify-center" v-if="!showForm">
      <h2 class="text-3xl font-bold text-secondary2 mb-4">Good news!</h2>
      <p class="text-lg mb-4">
        Get your 1-year access on PrepMyFuture using the link below.
      </p>

      <div class="mb-6">
        <h3 class="font-semibold text-xl mb-2">What does this mean?</h3>
        <ul class="space-y-2">
          <li class="flex items-start">
            <span class="text-green-500 mr-2">✓</span>
            On PrepMyFuture platform, you get access to practice questions that
            will help you prepare solidly for your examination.
          </li>
          <li class="flex items-start">
            <span class="text-green-500 mr-2">✓</span>
            You get to save some money too!
          </li>
        </ul>
      </div>

      <button @click="toggleForm" class="default-btn">
        Give Me Access Now
      </button>
    </div>

    <!-- Form Section -->
    <div
      class="p-8 md:w-1/2 flex flex-col justify-center bg-white"
      v-if="showForm"
    >
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-secondary2">
          Complete Your Registration
        </h2>
        <button
          @click="toggleForm"
          class="text-gray-600 hover:text-red-500"
          aria-label="Close"
        >
          ✖
        </button>
      </div>

      <form @submit.prevent="submitForm" class="space-y-4">
        <div class="space-y-2">
          <label for="fullName" class="block text-sm font-medium text-gray-700"
            >Full Name</label
          >
          <input
            id="fullName"
            type="text"
            class="form-control"
            v-model="form.fullName"
            data-error="Enter your full name"
            placeholder="Enter your full name"
            required
          />
          <p v-if="errors.fullName" class="text-red-500 text-sm mt-1">
            {{ errors.fullName }}
          </p>
        </div>

        <div class="space-y-2">
          <label for="email" class="block text-sm font-medium text-gray-700"
            >Email Address</label
          >
          <input
            id="email"
            type="email"
            class="form-control"
            v-model="form.email"
            data-error="Enter your email"
            placeholder="Enter your email"
            required
          />
          <p v-if="errors.email" class="text-red-500 text-sm mt-1">
            {{ errors.email }}
          </p>
        </div>

        <div class="space-y-2">
          <label for="phone" class="block text-sm font-medium text-gray-700"
            >Phone Number</label
          >
          <input
            id="phone"
            type="tel"
            class="form-control"
            v-model="form.phone"
            data-error="Enter your phone number"
            placeholder="Enter your phone number"
            required
          />
          <p v-if="errors.phone" class="text-red-500 text-sm mt-1">
            {{ errors.phone }}
          </p>
        </div>

        <button type="submit" class="default-btn w-full" :disabled="isLoading">
          <span v-if="isLoading" class="flex items-center justify-center">
            <svg
              class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Processing...
          </span>
          <span v-else>Pay for PrepMyFuture</span>
        </button>
      </form>
    </div>

    <!-- Image Section (always visible) -->
    <div class="md:w-1/2 md:order-2 flex justify-end items-end">
      <img
        src="@/assets/img/custom/prepmyfutureflier.jpg"
        alt="PrepMyFuture Flier"
        class="w-full h-full object-contain float-right"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import type { AxiosResponse } from "axios";
import { checkoutSessionForPrep } from "~/queries/checkout.js";
import { useToast } from "vue-toastification";
const toast = useToast();

const showForm = ref(false);
const isLoading = ref(false);

const form = reactive({
  fullName: "",
  email: "",
  phone: "",
});

const errors = reactive({
  fullName: "",
  email: "",
  phone: "",
});

const toggleForm = () => {
  showForm.value = !showForm.value;
  // Reset form and errors when toggling
  if (showForm.value) {
    // @ts-ignore
    Object.keys(form).forEach((key) => (form[key] = ""));
    // @ts-ignore
    Object.keys(errors).forEach((key) => (errors[key] = ""));
  }
};

const validateForm = () => {
  let isValid = true;

  // Validate full name
  if (!form.fullName.trim()) {
    errors.fullName = "Full name is required";
    isValid = false;
  } else {
    errors.fullName = "";
  }

  // Validate email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!form.email.trim()) {
    errors.email = "Email is required";
    isValid = false;
  } else if (!emailRegex.test(form.email)) {
    errors.email = "Please enter a valid email address";
    isValid = false;
  } else {
    errors.email = "";
  }

  // Validate phone
  if (!form.phone.trim()) {
    errors.phone = "Phone number is required";
    isValid = false;
  } else if (form.phone.length < 10) {
    errors.phone = "Please enter a valid phone number";
    isValid = false;
  } else {
    errors.phone = "";
  }

  return isValid;
};

const submitForm = async () => {
  if (!validateForm()) return;

  isLoading.value = true;

  try {
    // await new Promise(resolve => setTimeout(resolve, 2000));

    const data = {
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      successUrl: window.location.href,
      cancelUrl: window.location.href,
    };

    const response: AxiosResponse = await checkoutSessionForPrep(data);

    if (response.data.url) {
      window.location.href = response.data.url;
    } else {
      toast.error("Error creating checkout session!");
      console.error("Error creating checkout session:", response.data.error);
      isLoading.value = false;
    }

    // Reset form after successful submission
    // @ts-ignore
    Object.keys(form).forEach((key) => (form[key] = ""));
  } catch (error) {
    console.error("Error submitting form:", error);
    // alert('There was an error processing your request. Please try again.');
    toast.error("Error creating checkout session!");
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
/* Transition for form toggle */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
