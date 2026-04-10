<template>
  <div
    class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
  >
    <!-- Header -->
    <div class="bg-gradient-to-r from-purple-500 to-pink-600 px-6 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center"
          >
            <Icon icon="mdi:history" class="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 class="text-xl font-bold text-white">Payment History</h3>
            <p class="text-purple-100 text-xs">
              {{ payments?.length || 0 }} transactions
            </p>
          </div>
        </div>
        <button
          class="px-3 py-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg text-white text-xs font-semibold transition-colors flex items-center gap-1.5"
        >
          <Icon icon="mdi:download" class="w-4 h-4" />
          Export
        </button>
      </div>
    </div>

    <!-- Table (Desktop) -->
    <div class="hidden md:block overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th
              scope="col"
              class="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
            >
              <div class="flex items-center gap-1.5">
                <Icon icon="mdi:calendar" class="w-4 h-4" />
                Date
              </div>
            </th>
            <th
              scope="col"
              class="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
            >
              <div class="flex items-center gap-1.5">
                <Icon icon="mdi:account" class="w-4 h-4" />
                Student
              </div>
            </th>
            <th
              scope="col"
              class="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
            >
              <div class="flex items-center gap-1.5">
                <Icon icon="mdi:clock-outline" class="w-4 h-4" />
                Duration
              </div>
            </th>
            <th
              scope="col"
              class="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
            >
              <div class="flex items-center gap-1.5">
                <Icon icon="mdi:cash" class="w-4 h-4" />
                Amount
              </div>
            </th>
            <th
              scope="col"
              class="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider"
            >
              <div class="flex items-center gap-1.5">
                <Icon icon="mdi:checkbox-marked-circle" class="w-4 h-4" />
                Status
              </div>
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-100">
          <tr
            v-for="payment in payments"
            :key="payment.id"
            class="hover:bg-gray-50 transition-colors"
          >
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
              {{ payment.date }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="flex items-center gap-2">
                <div
                  class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center"
                >
                  <Icon icon="mdi:account" class="w-4 h-4 text-indigo-600" />
                </div>
                <span class="text-sm font-medium text-gray-900">{{
                  payment.studentName
                }}</span>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
              {{ payment.duration }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span class="text-sm font-bold text-green-700"
                >${{ payment.amount.toFixed(2) }}</span
              >
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span
                class="px-3 py-1 inline-flex items-center gap-1.5 text-xs font-semibold rounded-lg"
                :class="{
                  'bg-green-100 text-green-700': payment.status === 'Paid',
                  'bg-amber-100 text-amber-700': payment.status === 'Pending',
                  'bg-red-100 text-red-700': payment.status === 'Failed',
                }"
              >
                <Icon
                  :icon="
                    payment.status === 'Paid'
                      ? 'mdi:check-circle'
                      : payment.status === 'Pending'
                      ? 'mdi:clock-outline'
                      : 'mdi:alert-circle'
                  "
                  class="w-3.5 h-3.5"
                />
                {{ payment.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Card Layout (Mobile) -->
    <div class="md:hidden p-4 space-y-3">
      <div
        v-for="payment in payments"
        :key="payment.id"
        class="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-xl border border-gray-200"
      >
        <div class="flex items-start justify-between mb-3">
          <div class="flex items-center gap-2">
            <div
              class="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center"
            >
              <Icon icon="mdi:account" class="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <p class="font-semibold text-gray-900 text-sm">
                {{ payment.studentName }}
              </p>
              <p class="text-xs text-gray-600">{{ payment.date }}</p>
            </div>
          </div>
          <span
            class="px-2.5 py-1 inline-flex items-center gap-1 text-xs font-semibold rounded-lg"
            :class="{
              'bg-green-100 text-green-700': payment.status === 'Paid',
              'bg-amber-100 text-amber-700': payment.status === 'Pending',
              'bg-red-100 text-red-700': payment.status === 'Failed',
            }"
          >
            <Icon
              :icon="
                payment.status === 'Paid'
                  ? 'mdi:check-circle'
                  : payment.status === 'Pending'
                  ? 'mdi:clock-outline'
                  : 'mdi:alert-circle'
              "
              class="w-3 h-3"
            />
            {{ payment.status }}
          </span>
        </div>
        <div
          class="flex items-center justify-between pt-3 border-t border-gray-200"
        >
          <div class="flex items-center gap-4 text-xs text-gray-600">
            <div class="flex items-center gap-1">
              <Icon icon="mdi:clock-outline" class="w-3.5 h-3.5" />
              {{ payment.duration }}
            </div>
          </div>
          <p class="text-lg font-bold text-green-700">
            ${{ payment.amount.toFixed(2) }}
          </p>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="!payments || payments.length === 0" class="p-12 text-center">
      <div
        class="w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center mx-auto mb-4"
      >
        <Icon icon="mdi:receipt-text-outline" class="w-10 h-10 text-gray-400" />
      </div>
      <p class="text-gray-600 font-medium mb-1">No payment history</p>
      <p class="text-sm text-gray-500">
        Your payment transactions will appear here
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Icon } from "@iconify/vue";

interface PaymentHistoryItem {
  id: number;
  date: string;
  studentName: string;
  duration: string;
  amount: number;
  status: string;
}

defineProps({
  payments: {
    type: Array as () => PaymentHistoryItem[],
    default: () => [],
  },
});
</script>
