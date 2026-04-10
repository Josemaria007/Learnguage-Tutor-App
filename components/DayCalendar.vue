<template>
  <div :class="['calendar-container', { locked }]">
    <!-- Header row: an empty top-left cell for time labels then day names -->
    <div class="header">
      <div class="time-label header-cell"></div>
      <div v-for="day in days" :key="day" class="day header-cell text-[0.7rem] lg:text-base">
        {{ day }}
      </div>
    </div>
    <!-- Body: each row is one hour -->
    <div class="body">
      <div v-for="hour in hours" :key="hour" class="row">
        <!-- Time label column -->
        <div class="time-label cell">
          {{ formatHour(hour) }}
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
                blocked: isBlocked(getKey(day, hour)),
                available: !isBlocked(getKey(day, hour))
              }
            ]"
            @click="selectSlot(day, hour)"
        >
          <!-- Use a scoped slot if provided; otherwise, display content from cellContents -->
          <slot :day="day" :hour="hour">
            {{ cellContents[getKey(day, hour)] }}
          </slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DayCalendar',
  props: {
    // When locked is true, no cell is selectable.
    locked: {
      type: Boolean,
      default: false
    },
    // An object mapping cell keys (e.g., "Monday-14") to content.
    // Only cells with a truthy value will be available for selection.
    cellContents: {
      type: Object,
      default: () => ({})
    },
    // Optional array of keys for initially selected cells.
    initialSelectedSlots: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      // Days for the header.
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      // 24 hours (0 through 23)
      hours: Array.from({length: 24}, (_, i) => i),
      // Using a Set to manage selected cells.
      selectedSlots: new Set(this.initialSelectedSlots)
    }
  },
  methods: {
    // Format hour as "HH:00"
    formatHour(hour) {
      return `${hour.toString().padStart(2, '0')}:00`;
    },
    // Build a unique key for a slot.
    getKey(day, hour) {
      return `${day}-${hour}`;
    },
    // A cell is considered blocked if there’s no content or if it's globally blocked.
    isBlocked(key) {
      const [day, hour] = key.split("-");
      if (this.isGloballyBlocked(day, hour)) return true;
      return !this.cellContents[key];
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
    // Check if a slot is currently selected.
    isSelected(key) {
      return this.selectedSlots.has(key);
    },
    // Toggle selection on available (non-blocked) cells.
    selectSlot(day, hour) {
      const key = this.getKey(day, hour);
      if (this.locked || this.isBlocked(key)) return;
      if (this.selectedSlots.has(key)) {
        this.selectedSlots.delete(key);
      } else {
        this.selectedSlots.add(key);
      }
      // Force re-rendering to update the Set changes.
      this.$forceUpdate();
      // Emit the change event with the updated selection.
      this.$emit('slot-selection-changed', {
        key,
        selected: this.selectedSlots.has(key),
        selectedSlots: Array.from(this.selectedSlots)
      });
    }
  }
}
</script>

<style scoped>

.calendar-container {
  display: flex;
  flex-direction: column;
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  user-select: none;
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow-x: auto;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  background: #f9f9f9;
}


.header {
  display: grid;
  grid-template-columns: 150px repeat(7, 1fr);
  background: linear-gradient(135deg, #6a11cb, #2575fc);
  color: #fff;
  border-bottom: 2px solid rgba(0, 0, 0, 0.1);
}

.header-cell {
  padding: 12px;
  text-align: center;
  font-weight: bold;
  border-right: 1px solid rgba(255, 255, 255, 0.3);
}

.header-cell:last-child {
  border-right: none;
}


.body {
  display: flex;
  flex-direction: column;
}

.row {
  display: grid;
  grid-template-columns: 150px repeat(7, 1fr);
  border-bottom: 1px solid #eee;
}


.time-label.cell {
  background-color: #fff;
  font-weight: 600;
}


.cell {
  padding: 12px;
  border-right: 1px solid #eee;
  text-align: center;
  min-height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  position: relative;
}


.cell:last-child {
  border-right: none;
}


.timeslot {
  transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
  border-radius: 4px;
}


.timeslot.available {
  background-color: #fff;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.timeslot.available:hover {
  background-color: #e0f7fa;
  transform: scale(1.03);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}


.timeslot.selected {
  background: linear-gradient(135deg, #43cea2, #185a9d);
  color: #fff;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(24, 90, 157, 0.3);
}


.timeslot.blocked {
  background-color: #f0f0f0;
  cursor: not-allowed;
  pointer-events: none;
  opacity: 0.6;
}


.locked .timeslot {
  cursor: not-allowed;
  pointer-events: none;
}


@media (max-width: 600px) {
  .header, .row {
    grid-template-columns: 60px repeat(7, 1fr);
  }

  .header-cell, .cell {
    padding: 10px;
  }
}
</style>
