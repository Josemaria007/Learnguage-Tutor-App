<template>
  <div class="appointment-scheduler">
    <div class="calendar-navigation">
      <Icon @click="goToPreviousMonth" icon="ic:round-arrow-left" class="w-16 lg:w-24 h-16 lg:h-24"/>
      <h2 class="text-base lg:text-2xl font-bold">{{ monthName }} {{ year }}</h2>
      <Icon @click="goToNextMonth" icon="ic:round-arrow-right" class="w-16 lg:w-24 h-16 lg:h-24"/>
    </div>

    <div class="calendar">
      <div class="days-of-week">
        <div v-for="(day, index) in daysOfWeek" :key="index" class="day-of-week">
          {{ day }}
        </div>
      </div>
      <div class="calendar-grid">
        <div
            v-for="(day, index) in daysInMonth"
            :key="index"
            :class="{
            'day': true,
            'disabled': isBlocked(day),
            'selected': selectedDays.includes(`${currentYear}-${currentMonth + 1}-${day}`)
          }"
            @click="selectDay(day)"
        >
          {{ day }}
        </div>
      </div>
    </div>

    <div class="time-slots" v-if="selectedDays.length">
      <h3>Available Slots for {{ selectedDaysFormatted }}</h3>
      <div class="slots">
        <div
            v-for="(slot, index) in availableTimeSlots"
            :key="index"
            :class="{
                      'slot': true,
                      'disabled': !slot.available,
                      'selected-time': slot.time === selectedTime
                    }"
            @click="slot.available && selectTime(slot.time)"
        >
          {{ slot.time }}
        </div>
      </div>
    </div>

    <!--    <div v-if="selectedTime">-->
    <!--      <h4>Booking Summary</h4>-->
    <!--      <p>Selected Days: {{ selectedDaysFormatted }}</p>-->
    <!--      <p>Time: {{ selectedTime }}</p>-->
    <!--      <button class="default-btn" @click="bookAppointment">Book Appointment</button>-->
    <!--    </div>-->
  </div>
</template>


<script>
import {Icon} from "@iconify/vue";

export default {
  name: "BookingCalendar",
  props: {
    identifier: {
      type: String,
      required: true
    },
    modelValue: {
      type: Object, // Expect an object with `days` and `time` fields
      required: true,
    },
  },
  components: {Icon},
  data() {
    return {
      currentYear: new Date().getFullYear(),
      currentMonth: new Date().getMonth(),
      selectedDays: this.modelValue?.days || [], // Initialize from modelValue
      selectedTime: this.modelValue?.time || null,
      blockedDays: [],
      timeSlots: [
        "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
        "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
      ],
      bookedSlots: {},
      daysOfWeek: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    };
  },
  computed: {
    daysInMonth() {
      const totalDays = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
      const firstDay = new Date(this.currentYear, this.currentMonth, 1).getDay();
      const emptyDays = Array(firstDay).fill(null);
      const days = Array.from({length: totalDays}, (_, i) => i + 1);
      return [...emptyDays, ...days];
    },
    monthName() {
      return new Date(this.currentYear, this.currentMonth).toLocaleString("default", {
        month: "long",
      });
    },
    year() {
      return this.currentYear;
    },
    selectedDaysFormatted() {
      return this.selectedDays
          .map((day) => {
            const [year, month, date] = day.split("-").map(Number);
            return new Date(year, month - 1, date).toDateString();
          })
          .join(", ");
    },
    availableTimeSlots() {
      if (!this.selectedDays.length) return [];
      const booked = this.selectedDays.reduce((acc, day) => {
        const [year, month, dateNum] = day.split("-").map(Number);
        const dateKey = `${year}-${month}-${dateNum}`;
        return acc.concat(this.bookedSlots[dateKey] || []);
      }, []);
      return this.timeSlots.map((time) => {
        const isGloballyBlocked = this.selectedDays.some(day => this.isGloballyBlockedByDateTime(day, time));
        return {
          time,
          available: !booked.includes(time) && !isGloballyBlocked,
        };
      });
    },
  },
  methods: {
    goToPreviousMonth() {
      if (this.currentMonth === 0) {
        this.currentMonth = 11;
        this.currentYear -= 1;
      } else {
        this.currentMonth -= 1;
      }
      this.resetSelection();
    },
    goToNextMonth() {
      if (this.currentMonth === 11) {
        this.currentMonth = 0;
        this.currentYear += 1;
      } else {
        this.currentMonth += 1;
      }
      this.resetSelection();
    },
    resetSelection() {
      this.selectedDays = [];
      this.selectedTime = null;
      this.emitUpdate();
    },
    isBlocked(day) {
      if (day === null) return true;
      const today = new Date();
      const selectedDate = new Date(this.currentYear, this.currentMonth, day);
      return selectedDate < today || this.blockedDays.includes(day);
    },
    selectDay(day) {
      if (this.isBlocked(day)) return;

      const dateKey = `${this.currentYear}-${this.currentMonth + 1}-${day}`;
      if (this.selectedDays.includes(dateKey)) {
        this.selectedDays = this.selectedDays.filter((d) => d !== dateKey);
      } else if (this.selectedDays.length < 3) {
        this.selectedDays.push(dateKey);
      }

      this.selectedTime = null; // Reset time if any date changes
      this.emitUpdate();
    },
    selectTime(time) {
      if (!this.selectedDays.length) return; // Prevent selection without a date
      this.selectedTime = time;
      this.emitUpdate();
    },
    emitUpdate() {
      this.$emit("update:modelValue", {
        days: this.selectedDays,
        time: this.selectedTime,
      });
    },
    bookAppointment() {
      this.selectedDays.forEach((day) => {
        const dateKey = `${this.currentYear}-${this.currentMonth + 1}-${new Date(day).getDate()}`;
        if (!this.bookedSlots[dateKey]) this.bookedSlots[dateKey] = [];
        this.bookedSlots[dateKey].push(this.selectedTime);
      });

      alert(`Appointment booked on:\n${this.selectedDaysFormatted}\nAt: ${this.selectedTime}`);
      this.resetSelection();
    },
    isGloballyBlockedByDateTime(dayStr, timeStr) {
      // dayStr: "2026-4-1"
      // timeStr: "9:00 AM"
      const [year, month, dateNum] = dayStr.split("-").map(Number);
      const date = new Date(year, month - 1, dateNum);
      const dayName = date.toLocaleString('en-US', { weekday: 'long' });
      
      let hour;
      const [time, modifier] = timeStr.split(' ');
      let [h, m] = time.split(':').map(Number);
      if (modifier === 'PM' && h < 12) h += 12;
      if (modifier === 'AM' && h === 12) h = 0;
      hour = h;

      if (hour >= 2 && hour < 8) return true;
      if (dayName === "Sunday" && hour >= 2 && hour < 15) return true;
      return false;
    },
  },
  watch: {
    modelValue: {
      deep: true,
      handler(newValue) {
        this.selectedDays = newValue.days || [];
        this.selectedTime = newValue.time || null;
      },
    },
  },
};
</script>


<style scoped>
.appointment-scheduler {
  max-width: 600px;
  margin: 0 auto;
}

.calendar {
  text-align: center;
}

.days-of-week {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
  font-weight: bold;
  margin-bottom: 10px;
}

.day-of-week {
  text-align: center;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
}

.day {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px 20px 5px;
  text-align: center;
  cursor: pointer;
}

.day:hover {
  background: var(--mainColor);
  color: white;
}

.day.disabled {
  background: #eee;
  color: #aaa;
  cursor: not-allowed;
}

.day.selected {
  background: var(--secondaryColor2);
  color: white;
  font-weight: bold;
}

.time-slots {
  margin-top: 20px;
}

.slot {
  display: inline-block;
  padding: 10px 15px;
  margin: 5px;
  border: 1px solid #ddd;
  border-radius: 5px;
  cursor: pointer;
}

.slot:hover {
  background: var(--mainColor);
  color: white;
}

.slot.disabled {
  background: #eee;
  color: #aaa;
  cursor: not-allowed;
}

.calendar-navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.selected-time {
  background: var(--secondaryColor2);
  color: white;
  font-weight: bold;
}

</style>
