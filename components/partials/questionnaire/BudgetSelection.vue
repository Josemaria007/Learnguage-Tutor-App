<template>
  <div class="questionnaire-step">
    <h2 class="step-title">Budget Selection</h2>
    <div class="budget-slider">
      <label for="budget" class="section-title"
        >Set your budget (${{ selectedBudget }}+ per 1 hour lesson)</label
      >
      <input
        type="range"
        id="budget"
        min="3"
        max="40"
        step="1"
        v-model="selectedBudget"
      />
      <div class="budget-display">${{ selectedBudget }}+ per 1 hour lesson</div>
    </div>
    <div class="navigation-buttons">
      <button @click="$emit('back')" class="default-btn back-btn">Back</button>
      <button @click="next" class="default-btn next-btn">Next</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useQuestionnaireStore } from "~/store/questionnaire";

const questionnaireStore = useQuestionnaireStore();
const emit = defineEmits(["next", "back"]);

const selectedBudget = ref(questionnaireStore.answers.budget || 3);

const next = () => {
  questionnaireStore.setBudget(selectedBudget.value);
  emit("next");
};
</script>

<style scoped>
.questionnaire-step {
  background-color: var(--whiteColor);
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 2px 28px 0 rgba(0, 0, 0, 0.09);
}

.step-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 2rem;
  color: var(--blackColor);
}

.section-title {
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 1rem;
  color: var(--blackColor);
  display: block;
}

.budget-slider {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.budget-slider input[type="range"] {
  width: 100%;
  height: 8px;
  border-radius: 5px;
  background: #e9ecef;
  outline: none;
  -webkit-appearance: none;
}

.budget-slider input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--mainColor);
  cursor: pointer;
}

.budget-slider input[type="range"]::-moz-range-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--mainColor);
  cursor: pointer;
}

.budget-display {
  font-size: 18px;
  font-weight: 500;
  color: var(--mainColor);
  text-align: center;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 5px;
}

.navigation-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 2rem;
}

.default-btn {
  background-color: var(--mainColor);
  -webkit-transition: var(--transition);
  transition: var(--transition);
  padding: 15px 32px;
  color: var(--whiteColor);
  display: inline-block;
  border-radius: 35px;
  position: relative;
  border: none;
  font-size: var(--fontSize);
  font-weight: 300;
  font-size: 18px;
  text-decoration: none;
  cursor: pointer;
}

.default-btn:hover {
  background-color: var(--mainColor);
  color: var(--whiteColor);
  box-shadow: 0px 0px 0px 2.5px var(--whiteColor) inset,
    0px 0px 0px 3px var(--mainColor);
}

.back-btn {
  background-color: #f8f9fa;
  color: var(--blackColor);
  border: 1px solid #e9ecef;
}

.back-btn:hover {
  background-color: #e9ecef;
  color: var(--blackColor);
  box-shadow: none;
}
</style>
