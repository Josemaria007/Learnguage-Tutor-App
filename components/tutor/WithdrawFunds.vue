<template>
  <div
    class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
  >
    <!-- Header -->
    <div class="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-4">
      <div class="flex items-center gap-3">
        <div
          class="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center"
        >
          <Icon icon="mdi:bank-transfer" class="w-5 h-5 text-white" />
        </div>
        <h3 class="text-xl font-bold text-white">Withdraw Funds</h3>
      </div>
    </div>

    <!-- Content -->
    <div class="p-6 space-y-6">
      <!-- Payout Method -->
      <div>
        <div class="flex items-center gap-2 mb-3">
          <Icon icon="mdi:credit-card-settings" class="w-5 h-5 text-blue-600" />
          <h4 class="text-sm font-semibold text-gray-900">Payout Method</h4>
        </div>
        <div
          class="flex items-center justify-between p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl"
        >
          <div class="flex items-center gap-3">
            <div
              class="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center"
            >
              <Icon icon="mdi:paypal" class="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p class="text-sm font-semibold text-gray-900">PayPal</p>
              <p class="text-xs text-gray-600">tutor@example.com</p>
            </div>
          </div>
          <button
            class="px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-100 rounded-lg hover:bg-blue-200 transition-colors"
          >
            Change
          </button>
        </div>
      </div>

      <!-- Amount Input -->
      <div>
        <label
          for="amount"
          class="flex items-center gap-2 text-sm font-semibold text-gray-900 mb-2"
        >
          <Icon icon="mdi:cash" class="w-4 h-4 text-green-600" />
          Amount to Withdraw
        </label>
        <div class="relative">
          <div
            class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
          >
            <span class="text-gray-500 text-lg font-semibold">$</span>
          </div>
          <input
            type="number"
            id="amount"
            v-model="amount"
            class="block w-full pl-10 pr-4 py-3 text-lg font-semibold border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
            placeholder="0.00"
            step="0.01"
            min="0"
          />
        </div>
        <p class="text-xs text-gray-500 mt-2 flex items-center gap-1">
          <Icon icon="mdi:information-outline" class="w-3.5 h-3.5" />
          Minimum withdrawal amount: $10.00
        </p>
      </div>

      <!-- Request Button -->
      <button
        @click="requestPayout"
        :disabled="!amount || amount <= 0"
        class="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
      >
        <Icon icon="mdi:bank-transfer-out" class="w-5 h-5" />
        Request Payout
      </button>

      <!-- Info Notice -->
      <div class="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div class="flex gap-3">
          <Icon
            icon="mdi:information"
            class="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5"
          />
          <div class="text-xs text-blue-900">
            <p class="font-semibold mb-1">Payout Processing Time</p>
            <p class="text-blue-700">
              Payouts typically take 3-5 business days to process. You'll
              receive a confirmation email once your payout is approved.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Icon } from "@iconify/vue";

const amount = ref<number | null>(null);
const emit = defineEmits(["request-payout"]);

const requestPayout = () => {
  if (!amount.value || amount.value <= 0) {
    alert("Please enter a valid amount.");
    return;
  }
  if (amount.value < 10) {
    alert("Minimum withdrawal amount is $10.00");
    return;
  }
  emit("request-payout", amount.value);
  amount.value = null;
};
</script>
