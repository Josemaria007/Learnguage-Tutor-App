<template>
  <div class="questionnaire-step">
    <h2 class="step-title">Tutor Language Preference</h2>
    <div class="options">
      <div v-for="lang in languages" :key="lang.id" class="option">
        <input type="checkbox" :id="lang.id" :value="lang.id" v-model="selectedLanguages">
        <label :for="lang.id">{{ lang.label }}</label>
      </div>
    </div>
    <div class="navigation-buttons">
      <button @click="$emit('back')" class="default-btn back-btn">Back</button>
      <button @click="next" class="default-btn next-btn">Next</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useQuestionnaireStore } from '~/store/questionnaire';

const questionnaireStore = useQuestionnaireStore();
const emit = defineEmits(['next', 'back']);

const languages = [
  { id: 'english', label: 'English' },
  { id: 'spanish', label: 'Spanish' },
  { id: 'yoruba', label: 'Yoruba' },
  { id: 'igbo', label: 'Igbo' },
  { id: 'german', label: 'German' },
  { id: 'french', label: 'French' },
];

const selectedLanguages = ref(questionnaireStore.answers.tutorLanguage);

const next = () => {
  questionnaireStore.setTutorLanguage(selectedLanguages.value);
  emit('next');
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

.options {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.option {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: 5px;
  transition: var(--transition);
}

.option:hover {
  background-color: #f8f9fa;
}

.option input[type="checkbox"] {
  width: 18px;
  height: 18px;
  accent-color: var(--mainColor);
  cursor: pointer;
}

.option label {
  font-size: 18px;
  color: var(--blackColor);
  cursor: pointer;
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
  box-shadow: 0px 0px 0px 2.5px var(--whiteColor) inset, 0px 0px 0px 3px var(--mainColor);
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
