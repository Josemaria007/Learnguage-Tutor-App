<template>
  <div
    class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
  >
    <!-- Header -->
    <div class="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-4">
      <div class="flex items-center gap-3">
        <div
          class="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center"
        >
          <Icon icon="mdi:wallet" class="w-5 h-5 text-white" />
        </div>
        <h3 class="text-xl font-bold text-white">Your Wallet</h3>
      </div>
    </div>

    <!-- Balance Cards -->
    <div class="p-6 space-y-4">
      <!-- Current Balance -->
      <div
        class="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-xl border border-green-200"
      >
        <div class="flex items-start justify-between">
          <div>
            <div class="flex items-center gap-2 mb-2">
              <Icon icon="mdi:cash-check" class="w-5 h-5 text-green-600" />
              <p class="text-sm font-semibold text-green-900">
                Available Balance
              </p>
            </div>
            <p class="text-4xl font-bold text-green-700">
              ${{ balance.toFixed(2) }}
            </p>
            <p class="text-xs text-green-600 mt-1">Ready to withdraw</p>
          </div>
          <div
            class="w-12 h-12 rounded-xl bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center"
          >
            <Icon icon="mdi:trending-up" class="w-6 h-6 text-green-600" />
          </div>
        </div>
      </div>

      <!-- Pending Payouts -->
      <div
        class="bg-gradient-to-br from-amber-50 to-orange-50 p-5 rounded-xl border border-amber-200"
      >
        <div class="flex items-start justify-between">
          <div>
            <div class="flex items-center gap-2 mb-2">
              <Icon icon="mdi:clock-outline" class="w-5 h-5 text-amber-600" />
              <p class="text-sm font-semibold text-amber-900">
                Pending Payouts
              </p>
            </div>
            <p class="text-3xl font-bold text-amber-700">
              ${{ pending.toFixed(2) }}
            </p>
            <p class="text-xs text-amber-600 mt-1">Processing withdrawals</p>
          </div>
          <div
            class="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center"
          >
            <Icon icon="mdi:timer-sand" class="w-6 h-6 text-amber-600" />
          </div>
        </div>
      </div>

      <!-- Total Earnings Info -->
      <div class="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-lg">
        <Icon icon="mdi:information" class="w-4 h-4 text-gray-600" />
        <p class="text-xs text-gray-600">
          Total:
          <span class="font-semibold text-gray-900"
            >${{ (balance + pending).toFixed(2) }}</span
          >
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from "@iconify/vue";

defineProps({
  balance: {
    type: Number,
    default: 0,
  },
  pending: {
    type: Number,
    default: 0,
  },
});
</script>
