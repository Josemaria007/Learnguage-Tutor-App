<template>
  <div class="bg-white p-4 rounded-lg shadow-sm">
    <h2 class="text-lg font-semibold mb-3">Weekly Availability</h2>

    <div class="grid grid-cols-3 gap-2 items-end">
      <div>
        <label class="text-sm text-gray-600">Weekday</label>
        <select v-model="weekday" class="w-full border rounded p-2">
          <option v-for="(d, idx) in weekdays" :key="idx" :value="idx">
            {{ d }}
          </option>
        </select>
      </div>

      <div>
        <label class="text-sm text-gray-600">Hour (24h)</label>
        <input
          type="number"
          v-model.number="hour"
          class="w-full border rounded p-2"
          min="0"
          max="23"
        />
      </div>

      <div>
        <label class="text-sm text-gray-600">Duration (min)</label>
        <!-- Duration is fixed and not editable from the UI -->
        <input
          type="number"
          :value="duration"
          disabled
          class="w-full border rounded p-2 bg-gray-50 text-gray-700 cursor-not-allowed"
        />
      </div>
    </div>

    <div class="mt-3 flex gap-2">
      <button
        @click="addSlot"
        class="px-4 py-2 bg-indigo-600 text-white rounded"
      >
        Add Slot
      </button>
      <button @click="refresh" class="px-4 py-2 bg-gray-100 rounded">
        Refresh
      </button>
    </div>

    <div class="mt-4">
      <h3 class="text-sm font-medium text-gray-700 mb-2">Existing Slots</h3>
      <div v-if="loading" class="text-sm text-gray-500">Loading...</div>
      <div v-else-if="slots.length === 0" class="text-sm text-gray-500">
        No weekly slots yet.
      </div>

      <ul class="mt-2 space-y-2">
        <li
          v-for="s in slots"
          :key="s.id"
          class="flex items-center justify-between border rounded p-2"
        >
          <div class="text-sm text-gray-700">
            {{ weekdays[s.weekday] }} — {{ String(s.hour).padStart(2, "0") }}:00
            ({{ s.duration }}m)
          </div>
          <div class="flex gap-2">
            <button @click="deleteSlot(s.id)" class="text-red-600 text-sm">
              Delete
            </button>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { apiRequest } from "~/helpers/api-client";
import { useToast } from "vue-toastification";

const toast = useToast();

const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const weekday = ref(1);
const hour = ref(18);
const duration = ref(60);
const slots = ref<Array<any>>([]);
const loading = ref(false);

async function fetchProfileAndSlots() {
  loading.value = true;
  try {
    const profileResp = await apiRequest.get("/api/tutor/profile/");
    const tutorId = profileResp.data?.id;
    if (!tutorId) {
      toast.error("Could not determine tutor id");
      loading.value = false;
      return;
    }
    const res = await apiRequest.get(
      `/api/tutor/${tutorId}/weekly-availability/`
    );
    slots.value = res.data.weekly || [];
  } catch (err: any) {
    toast.error(
      err?.response?.data?.detail || "Failed to load weekly availability"
    );
  } finally {
    loading.value = false;
  }
}

async function addSlot() {
  try {
    const payload = {
      slots: [
        { weekday: weekday.value, hour: hour.value, duration: duration.value },
      ],
    };
    const res = await apiRequest.post(
      "/api/tutor/weekly-availability/",
      payload
    );
    toast.success("Slot added");
    // merge new slots into list
    if (res.data && res.data.weekly) {
      await fetchProfileAndSlots();
    }
  } catch (err: any) {
    toast.error(err?.response?.data?.detail || "Failed to add slot");
  }
}

async function deleteSlot(id: string) {
  try {
    await apiRequest.delete(`/api/tutor/weekly-availability/${id}/`);
    toast.success("Slot deleted");
    slots.value = slots.value.filter((s) => s.id !== id);
  } catch (err: any) {
    toast.error(err?.response?.data?.detail || "Failed to delete slot");
  }
}

function refresh() {
  fetchProfileAndSlots();
}

onMounted(() => {
  fetchProfileAndSlots();
});
</script>

<style scoped></style>
