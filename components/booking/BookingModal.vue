<template>
  <div
    v-if="visible"
    class="fixed inset-0 z-60 flex items-center justify-center p-4"
  >
    <div class="absolute inset-0 bg-black opacity-40" @click="close"></div>
    <div class="relative z-70 w-full max-w-4xl mx-4 max-h-[calc(100vh-2rem)]">
      <div class="bg-white rounded-lg shadow-lg overflow-hidden">
        <div
          class="p-4 border-b flex items-center justify-between sticky top-0 bg-white z-10"
        >
          <div>
            <h3 class="text-lg font-semibold">
              Book recurring weekly slots with {{ tutorName }}
            </h3>
            <p class="text-sm text-gray-500">
              Selected slots repeat every week.
            </p>
          </div>
          <button class="text-gray-500" @click="close">✕</button>
        </div>

        <div class="p-4 max-h-[calc(100vh-8rem)] overflow-auto">
          <div v-if="isLoading" class="py-8 text-center">
            Loading availability…
          </div>

          <div v-else>
            <div class="booking-calendar" v-if="!reservationInfo">
              <div class="mb-3 flex items-center gap-3 text-sm text-gray-600">
                <span class="flex items-center gap-2">
                  <span
                    class="w-3 h-3 rounded-full bg-emerald-500 ring-1 ring-white"
                  ></span>
                  <span>Available</span>
                </span>
                <span class="flex items-center gap-2">
                  <span
                    class="w-3 h-3 rounded-full"
                    style="background: #f59e0b"
                  ></span>
                  <span>Reserved</span>
                </span>
                <span class="flex items-center gap-2">
                  <span
                    class="w-3 h-3 rounded-full"
                    style="background: #ef4444"
                  ></span>
                  <span>Booked</span>
                </span>
                <span class="flex items-center gap-2">
                  <span
                    class="w-3 h-3 rounded-full bg-gray-300 ring-1 ring-white"
                  ></span>
                  <span>Unavailable</span>
                </span>
              </div>

              <DayCalendar3
                :available-slots="availableKeys"
                :initial-selected-slots="selectedKeys"
                :maximum-selection="maxSelection ?? undefined"
                :reserved-slots="reservedKeys"
                :booked-slots="bookedKeys"
                @slot-selection-changed="onSlotChange"
              />
            </div>

            <div
              class="mt-4 flex items-center justify-between"
              v-if="!reservationInfo"
            >
              <div>
                <p class="text-sm text-gray-600">
                  Selected: <strong>{{ selectedKeys.length }}</strong> slot(s)
                </p>
                <p class="text-sm text-gray-600">
                  Estimated weekly cost:
                  <strong>${{ weeklyPrice.toFixed(2) }} CAD</strong>
                </p>
              </div>

              <div class="flex items-center gap-2">
                <button
                  @click="clearSelection"
                  class="px-4 py-2 bg-gray-100 rounded"
                >
                  Clear
                </button>
                <button
                  :disabled="
                    selectedKeys.length === 0 || isProcessing || reservationInfo
                  "
                  @click="reserveSlots"
                  class="px-4 py-2 bg-indigo-600 text-white rounded"
                >
                  <span v-if="!isProcessing">Reserve</span>
                  <span v-else>Reserving...</span>
                </button>
              </div>
            </div>
            <div
              v-if="reservationInfo"
              class="mt-4 p-3 bg-yellow-50 border border-yellow-100 rounded"
            >
              <p class="text-sm mb-2">
                Slots reserved until
                <strong>{{ reservationInfo.expires_at }}</strong> — time
                remaining: <strong>{{ timeLeft }}</strong>
              </p>

              <div class="text-sm text-gray-700 mb-2">
                <div class="font-medium mb-1">Reserved slots:</div>
                <ul class="list-disc ml-5">
                  <li v-for="r in reservationInfo.reservations" :key="r.id">
                    {{ formatReservationSlot(r) }}
                  </li>
                </ul>
              </div>

              <div class="mt-3 flex items-center gap-2">
                <button
                  @click="proceedToPayment"
                  :disabled="isRedirecting"
                  class="px-4 py-2 bg-emerald-600 text-white rounded"
                >
                  <span v-if="!isRedirecting">Proceed to Payment</span>
                  <span v-else>Redirecting to payment...</span>
                </button>

                <button
                  @click="cancelReservationRelease"
                  class="px-4 py-2 bg-white border rounded"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";
import DayCalendar3 from "~/components/DayCalendar3.vue";
import { apiRequest } from "~/helpers/api-client";
import { useToast } from "vue-toastification";

interface TutorProp {
  id: string;
  name: string;
  payment_per_hour: string | number;
}

const props = defineProps<{
  tutor: TutorProp | null;
  visible: boolean;
  maxSelection?: number;
}>();
const emit = defineEmits(["close", "reserved"]);

const isLoading = ref(false);
const isProcessing = ref(false);
const tutorName = computed(() => (props.tutor ? props.tutor.name : ""));
const availableKeys = ref<string[]>([]);
const reservedKeys = ref<string[]>([]);
const bookedKeys = ref<string[]>([]);
const selectedKeys = ref<string[]>([]);
const reservationInfo = ref<any>(null);
const expiresAt = ref<Date | null>(null);
const timeLeft = ref<string>("");
let countdownTimer: number | null = null;
const isRedirecting = ref(false);
const maxSelection = computed(() => props.maxSelection ?? null);

const toast = useToast();

const weeklySlots = ref<any[]>([]);

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const formatReservationSlot = (r: any) => {
  try {
    const day = days[r.weekday] ?? `Day ${r.weekday}`;
    const hour = String(r.hour).padStart(2, "0");
    return `${day} ${hour}:00`;
  } catch (e) {
    return "Unknown slot";
  }
};

const startCountdown = () => {
  if (!expiresAt.value) return;
  if (countdownTimer) clearInterval(countdownTimer);
  const update = () => {
    const now = new Date();
    const diff = expiresAt.value!.getTime() - now.getTime();
    if (diff <= 0) {
      timeLeft.value = "Expired";
      reservationInfo.value = null;
      expiresAt.value = null;
      if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
      }
      return;
    }
    const hrs = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);
    timeLeft.value = `${hrs.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };
  update();
  countdownTimer = setInterval(update, 1000) as unknown as number;
};

onBeforeUnmount(() => {
  if (countdownTimer) clearInterval(countdownTimer);
});

const weeklyPrice = computed(() => {
  const perHour = Number(props.tutor?.payment_per_hour || 0);
  // assume each slot = 1 hour for pricing
  return perHour * selectedKeys.value.length;
});

const fetchAvailability = async () => {
  if (!props.tutor) return;
  isLoading.value = true;
  try {
    const res = await apiRequest.get(
      `/api/tutor/${props.tutor.id}/weekly-availability/`
    );
    const weekly = res.data.weekly || [];
    weeklySlots.value = weekly;
    // Map to DayCalendar keys like 'Monday-14'
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    availableKeys.value = weekly.map(
      (w: any) => `${days[w.weekday]}-${w.hour}`
    );
    // Parse reservations returned by the API (if any)
    const reservations = res.data.reservations || [];
    reservedKeys.value = [];
    bookedKeys.value = [];
    reservations.forEach((r: any) => {
      try {
        const key = `${days[r.weekday]}-${r.hour}`;
        if ((r.status || "").toLowerCase() === "booked")
          bookedKeys.value.push(key);
        else reservedKeys.value.push(key);
      } catch (e) {
        // ignore malformed reservation
      }
    });
  } catch (err) {
    console.error("Failed to load availability", err);
    availableKeys.value = [];
  } finally {
    isLoading.value = false;
  }
};

watch(
  () => props.visible,
  (v) => {
    if (v) {
      selectedKeys.value = [];
      reservationInfo.value = null;
      fetchAvailability();
    }
  }
);

onMounted(() => {
  if (props.visible) fetchAvailability();
});

const onSlotChange = (payload: any) => {
  // payload.selectedSlots is array of keys
  selectedKeys.value = payload.selectedSlots || [];
};

const clearSelection = () => {
  selectedKeys.value = [];
};

const close = () => {
  emit("close");
};

const reserveSlots = async () => {
  if (!props.tutor) return;
  isProcessing.value = true;
  try {
    // Convert selectedKeys to slots payload
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const payload = {
      slots: selectedKeys.value.map((k) => {
        const [day, hourStr] = k.split("-");
        return {
          weekday: days.indexOf(day),
          hour: Number(hourStr),
          duration: 60,
        };
      }),
    };

    const res = await apiRequest.post(
      `/api/tutor/${props.tutor.id}/reserve/`,
      payload
    );
    reservationInfo.value = res.data;
    // parse expiry and start countdown
    if (res.data?.expires_at) {
      try {
        expiresAt.value = new Date(res.data.expires_at);
        startCountdown();
      } catch (e) {
        console.warn("Could not parse expires_at", e);
      }
    }
    // emit reserved event with reservation details
    emit("reserved", res.data);
    // mark these slots as reserved in the calendar view
    try {
      const days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      const newKeys = (res.data?.reservations || []).map(
        (r: any) => `${days[r.weekday]}-${r.hour}`
      );
      newKeys.forEach((k: string) => {
        if (!reservedKeys.value.includes(k) && !bookedKeys.value.includes(k))
          reservedKeys.value.push(k);
      });
    } catch (e) {
      // ignore
    }
    // show success toast with expiry info
    if (res.data?.expires_at) {
      toast.success(
        `Slots reserved until ${res.data.expires_at}. Proceed to payment to confirm.`
      );
    } else {
      toast.success("Slots reserved. Proceed to payment to confirm.");
    }
  } catch (err: any) {
    console.error("Reserve failed", err);
    // Prefer a helpful message: parse backend detail like 'Slot 1-18 already reserved/booked.'
    const detail = err?.response?.data?.detail;
    let msg = "Could not reserve selected slots.";
    if (detail) {
      // try to parse 'Slot {weekday}-{hour}'
      const m = String(detail).match(/Slot\s+(\d+)-(\d+)/i);
      if (m) {
        const wd = Number(m[1]);
        const hr = Number(m[2]);
        const days = [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ];
        const dayName = days[wd] ?? `Day ${wd}`;
        // format hour as HH:00 (24h)
        const timeLabel = `${String(hr).padStart(2, "0")}:00`;
        msg = `The slot on ${dayName} at ${timeLabel} is already reserved or booked. Please pick another time.`;
      } else {
        msg = detail;
      }
    }
    toast.error(msg);
  } finally {
    isProcessing.value = false;
  }
};

const proceedToPayment = async () => {
  if (!reservationInfo.value) return;
  // gather reservation ids
  const reservationIds = (reservationInfo.value.reservations || []).map(
    (r: any) => r.id
  );
  if (!reservationIds.length) {
    toast.error("No reservations to pay for.");
    return;
  }

  isRedirecting.value = true;
  try {
    const res = await apiRequest.post("/checkout/session/", {
      reservation_ids: reservationIds,
      successUrl: window.location.href,
      cancelUrl: window.location.href,
    });

    const url = res.data.url;
    if (url) {
      // Redirect user to Stripe Checkout
      window.location.href = url;
    } else {
      throw new Error("No checkout url returned");
    }
  } catch (e: any) {
    console.error("Payment initiation failed", e);
    toast.error(e?.message || "Could not start payment.");
    isRedirecting.value = false;
  }
};

const cancelReservationRelease = () => {
  // user chooses not to pay now — just close modal or keep reservation visible
  // for now we simply close modal; backend reservation will expire in 24h
  close();
};
</script>

<style scoped>
/* minimal modal styles kept intentionally simple */
.z-60 {
  z-index: 60;
}
.z-70 {
  z-index: 70;
}
.unavailable {
  opacity: 0.45;
  cursor: not-allowed;
}

/* BookingModal-specific overrides for DayCalendar3 to make availability clear
   Uses deep selector so these changes only apply inside this modal instance. */
.booking-calendar ::v-deep .timeslot {
  /* ensure available slots are visually distinct inside modal */
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.booking-calendar ::v-deep .timeslot.unavailable {
  /* Subtle gray-out: reduce color saturation and lower opacity so available
     slots remain visually prominent. Keep layout and spacing intact. */
  filter: grayscale(1) brightness(0.85);
  opacity: 0.6;
  pointer-events: none;
  box-shadow: none !important;
  transform: none !important;
}
.booking-calendar ::v-deep .timeslot:not(.unavailable) {
  /* small green indicator in the corner for available slots */
  position: relative;
}
.booking-calendar
  ::v-deep
  .timeslot:not(.unavailable):not(.reserved):not(.booked)::after {
  content: "";
  position: absolute;
  top: 6px;
  right: 6px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981; /* emerald-500 */
  box-shadow: 0 0 0 2px rgba(16, 185, 129, 0.08);
}
.booking-calendar ::v-deep .timeslot.unavailable::after {
  display: none;
}

/* Do not show the green available-dot for reserved/booked slots; DayCalendar3 will render their indicators */
/* when a slot is reserved/booked, DayCalendar3 renders the indicator via .slot-indicator */

/* Make the legend items align nicely on small screens */
.booking-calendar .mb-3 {
  flex-wrap: wrap;
}
</style>
