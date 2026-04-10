<template>
  <div class="w-full float-left">
<!--    <div class="progress-bar-container w-full h-1 bg-gray-300 rounded-full">-->
      <div
          class="progress-bar-container bg-main h-[0.1rem] rounded-full transition-all duration-300 ease-in-out"
          :style="{ width: `${completionRate}%` }"
      ></div>
<!--    </div>-->
    <p class="text-sm text-gray-600 text-center mt-1">
      {{ completionRate }}% Complete
    </p>
  </div>
</template>

<script lang="ts">
import { computed } from "vue";

export default {
  name: "ProgressBar",
  props: {
    currentStep: {
      type: Number,
      required: true,
    },
    totalSteps: {
      type: Number,
      required: true,
    },
  },
  setup(props) {
    const completionRate = computed(() => {
      const rate = (props.currentStep / props.totalSteps) * 100;
      return Math.min(100, Math.max(0, Math.round(rate)));
    });

    return {
      completionRate,
    };
  },
};
</script>

<style scoped>
.progress-bar-container {
  position: relative;
}

.progress-bar {
  transition: width 0.3s ease-in-out;
}
</style>
