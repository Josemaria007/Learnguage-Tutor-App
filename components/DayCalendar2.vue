<template>
  <div :class="['calendar-container', { locked }]">
    <!-- Header row -->
    <div class="header">
      <div class="time-label header-cell"></div>
      <div v-for="day in days" :key="day" class="day header-cell">
        {{ day }}
      </div>
    </div>
    <!-- Body: each row represents a time slot defined in cellContents (or fallback whole hours) -->
    <div class="body">
      <div v-for="time in timeSlots" :key="time" class="row">
        <div class="time-label cell">
          {{ formatTime(time) }}
        </div>
        <div
            v-for="day in days"
            :key="getKey(day, time)"
            :class="[
            'cell',
            'timeslot',
            {
              selected: isSelected(getKey(day, time)),
              blocked: isBlocked(getKey(day, time)),
              available: !isBlocked(getKey(day, time))
            }
          ]"
            @click="selectSlot(day, time)"
        >
          <slot :day="day" :time="time">
            {{ cellContents[getKey(day, time)] }}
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
    locked: {
      type: Boolean,
      default: false
    },
    // Object mapping keys (e.g. "Monday-9:30") to content.
    cellContents: {
      type: Object,
      default: () => ({})
    },
    initialSelectedSlots: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      selectedSlots: new Set(this.initialSelectedSlots)
    };
  },
  computed: {
    // Compute the unique set of time strings (e.g. "9:30") from the cellContents keys.
    timeSlots() {
      const timesSet = new Set();
      const keys = Object.keys(this.cellContents);
      keys.forEach(key => {
        const parts = key.split('-');
        if (parts.length >= 2) {
          // Extract everything after the first hyphen as the time portion.
          const timePart = parts.slice(1).join('-');
          timesSet.add(timePart);
        }
      });
      // If no times found, fall back to whole hours.
      if (timesSet.size === 0) {
        for (let i = 0; i < 24; i++) {
          timesSet.add(i.toString());
        }
      }
      // Convert set to array and sort by time (converting to minutes).
      const timeArray = Array.from(timesSet);
      timeArray.sort((a, b) => {
        const toMinutes = timeStr => {
          if (timeStr.includes(':')) {
            const [h, m] = timeStr.split(':').map(Number);
            return h * 60 + m;
          }
          return Number(timeStr) * 60;
        };
        return toMinutes(a) - toMinutes(b);
      });
      return timeArray;
    }
  },
  methods: {
    // Format time strings: if already in "h:mm" or "hh:mm" format, pad as needed; otherwise, treat as whole hour.
    formatTime(time) {
      if (time.includes(':')) {
        const [h, m] = time.split(':');
        return `${h.padStart(2, '0')}:${m.padStart(2, '0')}`;
      } else {
        return time.toString().padStart(2, '0') + ':00';
      }
    },
    // Build the unique key for a cell.
    getKey(day, time) {
      return `${day}-${time}`;
    },
    // A cell is considered blocked if there’s no content or if it's globally blocked.
    isBlocked(key) {
      const parts = key.split('-');
      const day = parts[0];
      const time = parts.slice(1).join('-');
      if (this.isGloballyBlocked(day, time)) return true;
      return !this.cellContents[key];
    },
    isGloballyBlocked(day, time) {
      // 2 AM - 8 AM GMT+1 - all days
      // 2 AM - 3 PM GMT+1 - Sundays
      // time can be "2:00" or just "2"
      let hour;
      if (time.includes(':')) {
        hour = parseInt(time.split(':')[0]);
      } else {
        hour = parseInt(time);
      }
      if (hour >= 2 && hour < 8) return true;
      if (day === "Sunday" && hour >= 2 && hour < 15) return true;
      return false;
    },
    isSelected(key) {
      return this.selectedSlots.has(key);
    },
    // Toggle selection for available cells.
    selectSlot(day, time) {
      const key = this.getKey(day, time);
      if (this.locked || this.isBlocked(key)) return;
      if (this.selectedSlots.has(key)) {
        this.selectedSlots.delete(key);
      } else {
        this.selectedSlots.add(key);
      }
      this.$forceUpdate();
      this.$emit('slot-selection-changed', {
        key,
        selected: this.selectedSlots.has(key),
        selectedSlots: Array.from(this.selectedSlots)
      });
    }
  }
};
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
  background: #f9f9f9;
  scrollbar-width: none;
  min-width: max-content;
}

.header,
.row {
  display: grid;
  grid-template-columns: 150px repeat(7, minmax(150px, 1fr));
  min-width: max-content;
}

.header {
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

/*
.timeslot.available {
  background: linear-gradient(90deg,
  orange, green, blue, indigo, violet);
  background-size: 400% 100%;
  animation: rainbow 60s linear infinite;
  color: white;
  font-weight: bold;
  text-align: center;
  padding: 10px;
  border-radius: 5px;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

@keyframes rainbow {
  0% { background-position: 0% 50%; }
  100% { background-position: 100% 50%; }
}
*/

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
  .header,
  .row {
    grid-template-columns: 60px repeat(7, minmax(60px, 1fr));
  }
  .header-cell,
  .cell {
    padding: 10px;
  }
}
</style>
