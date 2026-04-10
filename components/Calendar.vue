<template>
  <div id="calendar">
    <div class="edu-section-title">
      <p class="sub-title">Events & Activity</p>
      <h2>Our{{ ' ' }} <span class="shape02">Rolling</span>{{ '  ' }}Schedule</h2>
    </div>
    <vue-cal
        v-model="selectedDate"
        :events="events"
        :time="false"
        :week-start="1"
        default-view="month"
        @event-click="onEventClick"
        style="height: 600px;"
        class="text-main"
    />
  </div>
</template>

<script>
import VueCal from "vue-cal";
import "vue-cal/dist/vuecal.css"; // Import the CSS for vue-cal

export default {
  components: {
    VueCal,
  },
  data() {
    return {
      selectedDate: null,
      events: [
        {
          title: "Meeting",
          start: "2024-11-15 10:00",
          end: "2024-11-15 11:30",
        },
        {
          title: "Workshop",
          start: "2024-11-18 13:00",
          end: "2024-11-18 15:00",
        },
      ],
    };
  },
  methods: {
    onEventClick(event) {
      alert(`You clicked on event: ${event.title}`);
    },
  },
};
</script>

<style scoped>
/* Optional custom styles */
.vuecal {
  font-family: Arial, sans-serif;
}
</style>
