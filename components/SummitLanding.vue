<template>
  <div
    class="summit-container min-h-screen bg-gradient-to-b from-blue-50 to-white"
  >
    <!-- Hero Section -->
    <section
      class="hero-section relative overflow-hidden bg-gradient-to-br from-indigo-900 via-blue-800 to-indigo-800 text-white py-20 px-6"
    >
      <div class="container mx-auto">
        <div
          class="flex flex-col lg:flex-row items-center justify-between gap-12"
        >
          <!-- Left Content -->
          <div class="lg:w-1/2 space-y-6 pt-20">
            <div class="flex items-center gap-3">
              <div
                class="w-12 h-12 bg-white rounded-lg flex items-center justify-center"
              >
                <span class="text-2xl">🍎</span>
              </div>
              <h3 class="text-xl font-semibold">The Language Summit 2025</h3>
            </div>

            <h1
              class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            >
              The Language Summit 2025 – <br />
              <span class="text-yellow-400">Learn. Grow. Transform.</span>
            </h1>

            <div class="flex flex-col sm:flex-row gap-4 text-lg">
              <div class="flex items-center gap-2">
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  ></path>
                </svg>
                <span>December 11 & 12</span>
              </div>
              <div class="flex items-center gap-2">
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  ></path>
                </svg>
                <span>Online</span>
              </div>
              <div class="flex items-center gap-2">
                <svg
                  class="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                <span>Free to Attend</span>
              </div>
            </div>

            <button
              @click="scrollToRegistration"
              class="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Register Now
            </button>
          </div>

          <!-- Right Images -->
          <div class="lg:w-1/2 relative">
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-4">
                <div
                  class="rounded-2xl overflow-hidden border-4 border-white shadow-xl"
                >
                  <img
                    src="/assets/img/custom/s1.jpg"
                    alt="Educator 1"
                    class="w-full h-48 object-cover"
                  />
                </div>
                <div
                  class="rounded-2xl overflow-hidden border-4 border-white shadow-xl"
                >
                  <img
                    src="/assets/img/custom/s2.jpg"
                    alt="Educator 2"
                    class="w-full h-48 object-cover"
                  />
                </div>
              </div>
              <div class="space-y-4 mt-8">
                <div
                  class="rounded-2xl overflow-hidden border-4 border-white shadow-xl"
                >
                  <img
                    src="/assets/img/custom/s3.jpg"
                    alt="Educator 3"
                    class="w-full h-48 object-cover"
                  />
                </div>
                <div
                  class="rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-white p-4"
                >
                  <div class="text-gray-800 text-center">
                    <p class="font-bold text-lg">Language Ponies</p>
                    <p class="text-sm">Expert Educators</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Summit Topics Section -->
    <section class="py-20 px-6 bg-white">
      <div class="container mx-auto max-w-6xl">
        <h2
          class="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12"
        >
          Summit <span class="text-indigo-600">Topics</span>
        </h2>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(topic, index) in summitTopics"
            :key="index"
            class="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-xl border-l-4 border-indigo-600 hover:shadow-lg transition-shadow"
          >
            <div class="flex items-start gap-3">
              <span
                class="flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm"
              >
                {{ index + 1 }}
              </span>
              <p class="text-gray-700 leading-relaxed">{{ topic }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Who Should Attend Section -->
    <section class="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div class="container mx-auto max-w-6xl">
        <h2
          class="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4"
        >
          Who Should <span class="text-indigo-600">Attend?</span>
        </h2>
        <p class="text-center text-gray-600 mb-12 text-lg">
          This summit is perfect for anyone looking to grow professionally and
          personally
        </p>

        <div class="grid md:grid-cols-3 gap-8">
          <div
            class="text-center space-y-4 p-6 rounded-xl hover:bg-white hover:shadow-xl transition-all"
          >
            <div
              class="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto"
            >
              <svg
                class="w-10 h-10 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                ></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900">Teachers</h3>
            <p class="text-gray-600">
              All teachers looking to enhance their teaching methods and grow
              their practice
            </p>
          </div>

          <div
            class="text-center space-y-4 p-6 rounded-xl hover:bg-white hover:shadow-xl transition-all"
          >
            <div
              class="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto"
            >
              <svg
                class="w-10 h-10 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                ></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900">Educators</h3>
            <p class="text-gray-600">
              Professional educators seeking to expand their impact and business
            </p>
          </div>

          <div
            class="text-center space-y-4 p-6 rounded-xl hover:bg-white hover:shadow-xl transition-all"
          >
            <div
              class="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto"
            >
              <svg
                class="w-10 h-10 text-yellow-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                ></path>
              </svg>
            </div>
            <h3 class="text-2xl font-bold text-gray-900">Adults</h3>
            <p class="text-gray-600">
              All adults seeking to improve their quality of life through
              learning
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Registration Section -->
    <section
      id="registration"
      class="py-20 px-6 bg-gradient-to-br from-indigo-900 via-blue-800 to-indigo-800 text-white"
    >
      <div class="container mx-auto max-w-2xl">
        <div class="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <h2
            class="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8"
          >
            Registration
          </h2>

          <form @submit.prevent="handleRegistration" class="space-y-6">
            <div>
              <label
                for="fullName"
                class="block text-gray-700 font-semibold mb-2"
              >
                Full Name <span class="text-red-500">*</span>
              </label>
              <input
                id="fullName"
                v-model="form.fullName"
                type="text"
                required
                placeholder="Enter your full name"
                class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-gray-900"
              />
              <p v-if="errors.fullName" class="text-red-500 text-sm mt-1">
                {{ errors.fullName }}
              </p>
            </div>

            <div>
              <label for="email" class="block text-gray-700 font-semibold mb-2">
                Email Address <span class="text-red-500">*</span>
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                placeholder="Enter your email address"
                class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-gray-900"
              />
              <p v-if="errors.email" class="text-red-500 text-sm mt-1">
                {{ errors.email }}
              </p>
            </div>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-lg text-lg transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ isSubmitting ? "Registering..." : "Register Now" }}
            </button>
          </form>

          <!-- Thank you page (shown after successful registration) -->
          <div
            v-if="showSuccess"
            class="mt-8 p-6 bg-green-50 rounded-2xl shadow-sm text-center"
          >
            <h3 class="text-2xl font-bold text-gray-900 mb-3">
              Thank you for registering for The Language Summit 2025.
            </h3>

            <a
              :href="whatsappGroupLink"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
                />
              </svg>
              <span
                >Stay connected! Click below to follow our WhatsApp channel for
                meeting reminders and helpful updates.</span
              >
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer CTA -->
    <section class="py-12 px-6 bg-gray-900 text-white text-center">
      <div class="container mx-auto">
        <p class="text-lg mb-4">Questions? Contact us at</p>
        <a
          href="mailto:info@learnguage.com"
          class="text-yellow-400 hover:text-yellow-300 text-xl font-semibold"
        >
          info@learnguage.online
        </a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { apiRequest } from "~/helpers/api-client";

const summitTopics = [
  "AI tools for All Tutors and Educators",
  "AI tools for Tutors - Advanced Techniques",
  'The Business of Online Learning: Transform your "overbooked schedule" to "we are hiring"',
  "The Educator's Secret to a consistently booked Calendar",
  "Language Learning And Its Benefits in today's world",
  "Language Learning Is Easy: Follow the steps",
  "The TEF and TCF exams - All you need to know about them",
  "JAPA to Canada - Is there still a way?",
  "How French Language Changed My Life - A story of grit and excellence",
];

const form = ref({
  fullName: "",
  email: "",
});

const errors = ref({
  fullName: "",
  email: "",
});

const isSubmitting = ref(false);
const showSuccess = ref(false);

// Replace with your actual WhatsApp group link
const whatsappGroupLink =
  "https://whatsapp.com/channel/0029Vb6iWQH8KMqu7VoA4a2Z";

const scrollToRegistration = () => {
  const element = document.getElementById("registration");
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
};

const validateForm = () => {
  let isValid = true;
  errors.value = { fullName: "", email: "" };

  if (!form.value.fullName.trim()) {
    errors.value.fullName = "Full name is required";
    isValid = false;
  }

  if (!form.value.email.trim()) {
    errors.value.email = "Email address is required";
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = "Please enter a valid email address";
    isValid = false;
  }

  return isValid;
};

const handleRegistration = async () => {
  if (!validateForm()) {
    return;
  }

  isSubmitting.value = true;

  try {
    // Use centralized API client (respects BASE_URL and auth)
    try {
      const res = await apiRequest.post("/api/summit-registration/", {
        fullName: form.value.fullName,
        email: form.value.email,
      });

      // axios responses commonly return 200 or 201 for created resources
      if (res && (res.status === 200 || res.status === 201)) {
        showSuccess.value = true;
        form.value = { fullName: "", email: "" };
      } else {
        console.error("Registration unexpected response", res);
        errors.value.email = "Registration failed. Please try again later.";
        return;
      }
    } catch (err: any) {
      // apiRequest throws an object { message, status, data }
      console.error("Registration failed", err);
      errors.value.email =
        err?.message || "Registration failed. Please try again.";
      return;
    }

    // keep success UI visible until the user navigates away or reloads
  } catch (error) {
    console.error("Registration error:", error);
    errors.value.email = "Registration failed. Please check your connection.";
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.summit-container {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
    Ubuntu, Cantarell, sans-serif;
}

@media (max-width: 768px) {
  .hero-section h1 {
    font-size: 2rem;
  }
}
</style>
