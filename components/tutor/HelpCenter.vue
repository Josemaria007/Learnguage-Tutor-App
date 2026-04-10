<template>
  <div
    class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
  >
    <!-- Header -->
    <div
      class="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-purple-50"
    >
      <div class="flex items-center gap-3">
        <div class="p-2 bg-indigo-100 rounded-lg">
          <Icon icon="mdi:help-circle" class="text-xl text-indigo-600" />
        </div>
        <div>
          <h3 class="text-lg font-semibold text-gray-900">
            Frequently Asked Questions
          </h3>
          <p class="text-sm text-gray-600">Find answers to common questions</p>
        </div>
      </div>
    </div>

    <!-- FAQs -->
    <div class="p-6">
      <div class="space-y-4">
        <div
          v-for="(faq, index) in faqs"
          :key="index"
          class="border border-gray-200 rounded-lg overflow-hidden transition-all hover:shadow-md"
          :class="{ 'ring-2 ring-indigo-500 ring-opacity-50': faq.open }"
        >
          <button
            @click="toggleFaq(index)"
            class="w-full flex justify-between items-center text-left p-4 hover:bg-gray-50 transition-colors"
          >
            <span class="font-semibold text-gray-800 flex items-center gap-2">
              <Icon :icon="faq.icon" class="text-xl text-indigo-600" />
              {{ faq.question }}
            </span>
            <Icon
              icon="mdi:chevron-down"
              class="text-2xl text-gray-400 transform transition-transform duration-200"
              :class="{ 'rotate-180': faq.open }"
            />
          </button>
          <div
            v-if="faq.open"
            class="px-4 pb-4 text-sm text-gray-600 bg-gray-50 border-t border-gray-200"
          >
            <p class="pt-3">{{ faq.answer }}</p>
          </div>
        </div>
      </div>

      <!-- Tutor Policies -->
      <div
        class="mt-6 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100"
      >
        <div class="flex items-start gap-3">
          <div class="p-2 bg-blue-100 rounded-lg flex-shrink-0">
            <Icon icon="mdi:file-document" class="text-xl text-blue-600" />
          </div>
          <div class="flex-1">
            <h4 class="font-semibold text-gray-900 mb-1">Tutor Policies</h4>
            <p class="text-sm text-gray-600 mb-2">
              Review our comprehensive policies for tutors
            </p>
            <a
              href="https://docs.google.com/document/d/1t4Aj37dK55sEhMVgcyji9vCnJhs5HTaS/edit?usp=drivesdk&ouid=117429044996680262871&rtpof=true&sd=true"
              target="_blank"
              class="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              View policies
              <Icon icon="mdi:arrow-right" class="text-lg" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Icon } from "@iconify/vue";

const faqs = ref([
  {
    question: "How do I get paid?",
    answer:
      "Payouts are processed weekly via your chosen payout method. You can manage your payout methods in the Earnings tab. Ensure your payment details are up to date for smooth transactions.",
    icon: "mdi:cash-multiple",
    open: false,
  },
  {
    question: "How do I set my availability?",
    answer:
      'You can set your availability in the "My Schedule" tab. Students will be able to book lessons during your available time slots. You can add recurring slots or one-off availability.',
    icon: "mdi:calendar-clock",
    open: false,
  },
  {
    question: "What happens if a student cancels a lesson?",
    answer:
      "Our cancellation policy ensures that you are compensated for last-minute cancellations. If a student cancels within 24 hours of the lesson, you will receive 50% of the lesson fee. Please refer to the tutor policies for more details.",
    icon: "mdi:calendar-remove",
    open: false,
  },
  {
    question: "How do I prepare for my first lesson?",
    answer:
      "Review the student's profile and learning goals before the lesson. Test your audio and video setup, and have any teaching materials ready. Join the lesson room 5 minutes early to ensure everything is working properly.",
    icon: "mdi:lightbulb-on",
    open: false,
  },
  {
    question: "Can I reschedule a lesson?",
    answer:
      "Yes, you can request to reschedule a lesson by contacting the student at least 24 hours in advance. Both parties must agree to the new time. Frequent rescheduling may affect your rating.",
    icon: "mdi:calendar-sync",
    open: false,
  },
]);

const toggleFaq = (index: number) => {
  faqs.value[index].open = !faqs.value[index].open;
};
</script>

<style scoped></style>
