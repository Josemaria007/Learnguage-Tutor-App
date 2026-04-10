<template>
  <div :class="['calendar-container', { locked }]">
    <!-- Header row: an empty top-left cell for time labels then day names -->
    <div class="header">
      <div class="time-label header-cell"></div>
      <div v-for="day in days" :key="day" class="day header-cell">
        <span class="day-full">{{ day }}</span>
        <span class="day-short">{{ day.substring(0, 3) }}</span>
      </div>
    </div>
    <!-- Body: each row is one hour -->
    <div class="body">
      <div v-for="hour in hours" :key="hour" class="row">
        <!-- Time label column, displaying time converted to user's timezone -->
        <div class="time-label cell">
          <span class="time-text">{{
            convertToUserTimeZone(formatHourAmPm(hour))
          }}</span>
        </div>
        <!-- Time slots for each day -->
        <div
          v-for="day in days"
          :key="getKey(day, hour)"
          :class="[
            'cell',
            'timeslot',
            {
              selected: isSelected(getKey(day, hour)),
              'hover-enabled':
                !locked &&
                !isReserved(getKey(day, hour)) &&
                !isBooked(getKey(day, hour)),
              reserved: isReserved(getKey(day, hour)),
              booked: isBooked(getKey(day, hour)),
              unavailable: !isAvailable(getKey(day, hour)),
            },
          ]"
          @click="selectSlot(day, hour)"
        >
          <!-- If selected, display "Day Time" in user time; otherwise, display nothing -->
          <span class="slot-indicator" aria-hidden="true"></span>
          <slot :day="day" :hour="hour">
            <span v-if="isSelected(getKey(day, hour))" class="selected-text">
              <span class="selected-day">{{ day.substring(0, 3) }}</span>
              <span class="selected-time">{{
                convertToUserTimeZone(formatHourAmPm(hour))
              }}</span>
            </span>
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { parse, format } from "date-fns";
import { fromZonedTime, toZonedTime } from "date-fns-tz";

export default {
  name: "DayCalendar3",
  props: {
    // When locked is true, no cell is selectable.
    locked: {
      type: Boolean,
      default: false,
    },
    // Optional array of keys for initially selected cells.
    initialSelectedSlots: {
      type: Array,
      default: () => [],
    },
    // Optional array of keys that are available for selection (e.g., ['Monday-14']).
    availableSlots: {
      type: Array,
      default: () => [],
    },
    // Optional array of keys that are reserved (visual-only; not selectable)
    reservedSlots: {
      type: Array,
      default: () => [],
    },
    // Optional array of keys that are booked (visual-only; not selectable)
    bookedSlots: {
      type: Array,
      default: () => [],
    },
    // maximumSelection determines how many cells can be selected at most.
    // If not defined (or null), users can select as many cells as they want.
    maximumSelection: {
      type: Number,
      default: null,
    },
  },
  data() {
    return {
      // Days for the header.
      days: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      // 24 hours (0 through 23)
      hours: Array.from({ length: 24 }, (_, i) => i),
      // Using a Set to manage selected cells.
      selectedSlots: new Set(this.initialSelectedSlots),
    };
  },
  methods: {
    // Format hour as "HH:00" for potential internal use.
    formatHour(hour) {
      return `${hour.toString().padStart(2, "0")}:00`;
    },
    // Convert the 24-hour time to AM/PM format (e.g., 0 -> "12AM", 13 -> "1PM").
    formatHourAmPm(hour) {
      const h = Number(hour);
      const period = h >= 12 ? "PM" : "AM";
      let displayHour = h % 12;
      if (displayHour === 0) displayHour = 12;
      return displayHour + period;
    },
    // Build a unique key for a cell.
    getKey(day, hour) {
      return `${day}-${hour}`;
    },
    // Check if a cell is currently selected.
    isSelected(key) {
      return this.selectedSlots.has(key);
    },
    // Toggle selection on the cell.
    selectSlot(day, hour) {
      const key = this.getKey(day, hour);
      if (this.locked) return;
      // Prevent selecting reserved or booked slots
      if (this.isReserved(key) || this.isBooked(key)) return;
      // If the slot is globally blocked, prevent selection.
      const [slotDay, slotHour] = key.split("-");
      if (this.isGloballyBlocked(slotDay, slotHour)) return;

      // If the slot is not available and not already selected, prevent selecting it.
      if (
        this.availableSlots &&
        this.availableSlots.length > 0 &&
        !this.availableSlots.includes(key) &&
        !this.selectedSlots.has(key)
      ) {
        // Not available to select
        return;
      }
      // If the cell is not selected and the maximum is reached, do nothing.
      if (
        !this.selectedSlots.has(key) &&
        this.maximumSelection !== null &&
        this.selectedSlots.size >= this.maximumSelection
      ) {
        return;
      }
      // Toggle selection.
      if (this.selectedSlots.has(key)) {
        this.selectedSlots.delete(key);
      } else {
        this.selectedSlots.add(key);
      }
      // Force re-rendering to update the Set changes.
      this.$forceUpdate();

      // Emit the change event with the updated selection.
      // The key and selectedSlots still use GMT+1 values.
      this.$emit("slot-selection-changed", {
        key,
        selected: this.selectedSlots.has(key),
        selectedSlots: Array.from(this.selectedSlots),
      });
    },
    // Converts a GMT+1 formatted time (e.g., "4AM") into the user's local timezone.
    convertToUserTimeZone(timeStr) {
      // Detect user's timezone.
      const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      // Parse the input time string (assumed to be in GMT+1) into a Date object.
      const parsedDate = parse(timeStr, "hha", new Date());
      // Convert from the base timezone (GMT+1) to UTC.
      const utcDate = fromZonedTime(parsedDate, "Etc/GMT-1");
      // Convert UTC to the user's timezone.
      const userTime = toZonedTime(utcDate, userTimeZone);
      // Format the converted time for the user.
      return format(userTime, "h:mmaaa");
    },
    // Check if a slot is globally blocked (2 AM - 8 AM GMT+1 daily, 2 AM - 3 PM GMT+1 Sundays)
    isGloballyBlocked(day, hour) {
      const h = Number(hour);
      // 2 AM - 8 AM GMT+1 - all days
      if (h >= 2 && h < 8) return true;
      // 2 AM - 3 PM GMT+1 - Sundays
      if (day === "Sunday" && h >= 2 && h < 15) return true;
      return false;
    },
    // Check whether a given slot key is available (if availableSlots is empty, treat all as available)
    isAvailable(key) {
      const [day, hour] = key.split("-");
      if (this.isGloballyBlocked(day, hour)) return false;
      if (!this.availableSlots || this.availableSlots.length === 0) return true;
      return this.availableSlots.includes(key);
    },
    // Check reserved/booked states
    isReserved(key) {
      return (
        this.reservedSlots &&
        this.reservedSlots.length > 0 &&
        this.reservedSlots.includes(key)
      );
    },
    isBooked(key) {
      return (
        this.bookedSlots &&
        this.bookedSlots.length > 0 &&
        this.bookedSlots.includes(key)
      );
    },
  },
};
</script>

<style scoped>
.calendar-container {
  display: flex;
  flex-direction: column;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen,
    Ubuntu, Cantarell, sans-serif;
  user-select: none;
  border-radius: 16px;
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: #e2e8f0 #f8fafc;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05), 0 10px 25px -5px rgba(0, 0, 0, 0.1),
    0 20px 40px -5px rgba(0, 0, 0, 0.04);
  background: #ffffff;
  backdrop-filter: blur(10px);
  min-width: 100%;
  position: relative;
}

.header {
  display: grid;
  grid-template-columns: 120px repeat(7, minmax(100px, 1fr));
  color: #ffffff;
  position: sticky;
  top: 0;
  z-index: 10;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.header-cell {
  padding: 20px 16px;
  text-align: center;
  font-weight: 600;
  font-size: 14px;
  letter-spacing: 0.5px;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.time-label.header-cell {
  position: sticky;
  left: 0;
  z-index: 11;
}

.header-cell:last-child {
  border-right: none;
}

.day-full {
  display: block;
}

.day-short {
  display: none;
}

.body {
  display: flex;
  flex-direction: column;
}

.calendar-container::-webkit-scrollbar {
  height: 8px;
}

.calendar-container::-webkit-scrollbar-track {
  background: #f8fafc;
}

.calendar-container::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 4px;
}

.calendar-container::-webkit-scrollbar-thumb:hover {
  background: #cbd5e1;
}

.row {
  display: grid;
  grid-template-columns: 120px repeat(7, minmax(100px, 1fr));
  border-bottom: 1px solid #f1f5f9;
  min-width: 100%;
}

.row:last-child {
  border-bottom: none;
}

.time-label.cell {
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  font-weight: 600;
  color: #475569;
  border-right: 1px solid #e2e8f0;
  position: sticky;
  left: 0;
  z-index: 5;
}

.time-text {
  font-size: 13px;
  letter-spacing: 0.25px;
}

.cell {
  padding: 12px 8px;
  border-right: 1px solid #f1f5f9;
  text-align: center;
  min-height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  position: relative;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.cell:last-child {
  border-right: none;
}

.timeslot {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 8px;
  margin: 2px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.timeslot::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  opacity: 0;
  transition: opacity 0.2s ease;
}

.timeslot.hover-enabled:hover::before {
  opacity: 1;
}

.timeslot.hover-enabled:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04);
}

.timeslot.selected {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: #ffffff;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3),
    0 2px 4px rgba(59, 130, 246, 0.2);
}

.timeslot.selected::before {
  display: none;
}

.timeslot.unavailable {
  opacity: 0.45;
  cursor: not-allowed;
}

/* Visual states for reserved and booked slots */
.timeslot .slot-indicator {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.04);
  opacity: 0;
  transition: opacity 0.12s ease, transform 0.12s ease;
}
.timeslot.reserved {
  opacity: 0.85;
  cursor: not-allowed;
  pointer-events: none;
  filter: saturate(0.85) brightness(0.98);
}
.timeslot.reserved .slot-indicator {
  opacity: 1;
  background: #f59e0b; /* amber-500 / reserved */
  box-shadow: 0 0 0 2px rgba(245, 158, 11, 0.08);
}
.timeslot.booked {
  opacity: 0.75;
  cursor: not-allowed;
  pointer-events: none;
  filter: grayscale(0.3) brightness(0.9);
}
.timeslot.booked .slot-indicator {
  opacity: 1;
  background: #ef4444; /* red-500 / booked */
  box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.08);
}

.selected-text {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  position: relative;
  z-index: 1;
}

.selected-day {
  font-size: 12px;
  font-weight: 500;
  opacity: 0.9;
}

.selected-time {
  font-size: 11px;
  font-weight: 600;
  opacity: 0.95;
}

/* Locked state styling */
.locked .timeslot {
  cursor: not-allowed;
  pointer-events: none;
  opacity: 0.6;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .header,
  .row {
    grid-template-columns: 100px repeat(7, minmax(90px, 1fr));
  }

  .header-cell,
  .cell {
    padding: 12px 6px;
    min-height: 50px;
  }

  .time-text {
    font-size: 12px;
  }
}

@media (max-width: 768px) {
  .calendar-container {
    border-radius: 12px;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05),
      0 4px 20px -4px rgba(0, 0, 0, 0.1);
  }

  .header,
  .row {
    grid-template-columns: 80px repeat(7, minmax(80px, 1fr));
  }

  .header-cell {
    padding: 16px 8px;
    font-size: 13px;
    min-height: 50px;
  }

  .day-full {
    display: none;
  }

  .day-short {
    display: block;
  }

  .cell {
    padding: 10px 4px;
    min-height: 45px;
  }

  .time-text {
    font-size: 11px;
  }

  .selected-day {
    font-size: 11px;
  }

  .selected-time {
    font-size: 10px;
  }
}

@media (max-width: 640px) {
  .header,
  .row {
    grid-template-columns: 70px repeat(7, minmax(70px, 1fr));
  }

  .header-cell,
  .cell {
    padding: 8px 4px;
    min-height: 40px;
  }

  .header-cell {
    font-size: 12px;
  }

  .time-text {
    font-size: 10px;
  }

  .timeslot {
    margin: 1px;
    border-radius: 6px;
  }
}

/* High DPI displays */
@media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
  .calendar-container {
    border: 0.5px solid rgba(0, 0, 0, 0.1);
  }

  .header-cell,
  .cell {
    border-right: 0.5px solid rgba(0, 0, 0, 0.1);
  }

  .row {
    border-bottom: 0.5px solid rgba(0, 0, 0, 0.05);
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .calendar-container {
    background: #1e293b;
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.05),
      0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 20px 40px -5px rgba(0, 0, 0, 0.2);
  }

  .header-cell {
    background: linear-gradient(135deg, #4338ca 0%, #6366f1 100%);
  }

  .time-label.cell {
    background: linear-gradient(135deg, #334155 0%, #475569 100%);
    color: #e2e8f0;
    border-right-color: #475569;
  }

  .cell {
    background: #1e293b;
    border-right-color: #334155;
  }

  .row {
    border-bottom-color: #334155;
  }

  .timeslot::before {
    background: linear-gradient(135deg, #1e40af 0%, #3730a3 100%);
  }
}

/* Accessibility improvements */
@media (prefers-reduced-motion: reduce) {
  .timeslot,
  .timeslot::before {
    transition: none;
  }

  .timeslot.hover-enabled:hover {
    transform: none;
  }
}

/* Focus styles for keyboard navigation */
.timeslot:focus {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

.timeslot:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
</style>
