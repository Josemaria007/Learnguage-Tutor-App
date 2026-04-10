<template>
  <div class="questionnaire-step">
    <h2 class="step-title">Topic/Focus Area</h2>
    <div class="options">
      <div v-for="topic in topics" :key="topic.id" class="option">
        <input type="radio" :id="topic.id" :value="topic.id" v-model="selectedTopic">
        <label :for="topic.id">{{ topic.label }}</label>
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

const topics = [
  { id: 'conversational', label: 'Conversational' },
  { id: 'beginner', label: 'Beginner' },
  { id: 'intensive', label: 'Intensive' },
  { id: 'delf', label: 'DELF' },
  { id: 'dalf', label: 'DALF' },
  { id: 'business', label: 'Business French' },
  { id: 'kids', label: 'Specialties for kids' },
  { id: 'tcf', label: 'TCF' },
  { id: 'tef', label: 'TEF' },
  { id: 'ielts', label: 'IELTS' },
];

const selectedTopic = ref(questionnaireStore.answers.topicFocus);

const next = () => {
  questionnaireStore.setTopicFocus(selectedTopic.value);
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

.option input[type="radio"] {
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
