<template>
  <div class="bg-white p-6 rounded-xl border border-gray-200">
    <h3 class="text-lg font-medium text-gray-900 mb-4">My Calendar</h3>
    <vue-cal
      :events="events"
      :time-from="8 * 60"
      :time-to="20 * 60"
      :disable-views="['years', 'year']"
      active-view="month"
      class="vuecal--full-height-delete"
      :on-event-click="onEventClick"
    >
      <template #event-renderer="{ event, view }">
        <div class="vuecal__event-title font-semibold" v-html="event.title"></div>
        <div class="vuecal__event-content" v-if="event.content">
          <p class="text-xs">{{ event.content }}</p>
        </div>
        <div class="text-xs mt-1">{{ event.start.format('h:mm A') }} - {{ event.end.format('h:mm A') }}</div>
      </template>
    </vue-cal>
  </div>
</template>

<script setup lang="ts">
import VueCal from 'vue-cal';
import 'vue-cal/dist/vuecal.css';

defineProps({
  events: {
    type: Array,
    default: () => [],
  },
});

const onEventClick = (event, e) => {
  console.log('Event clicked:', event);
  // Prevent default action (opening modal)
  e.stopPropagation();
};
</script>

<style>
.vuecal__event.booked-lesson {
  background-color: rgba(37, 99, 235, 0.8);
  color: #fff;
  border: 1px solid #1e40af;
}

.vuecal__event.available-slot {
  background-color: rgba(16, 185, 129, 0.2);
  color: #047857;
  border: 1px solid #065f46;
}

.vuecal--full-height-delete .vuecal__event-title {
    white-space: normal;
}
</style>
