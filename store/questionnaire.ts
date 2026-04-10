import { defineStore } from 'pinia';

type Availability = {
  days: string[];
  times: string[];
};

type Answers = {
  learningGoals: string[];
  language: string;
  ageGroup: string;
  goalTimeline: string;
  topicFocus: string;
  startingLevel: string;
  tutorLanguage: string[];
  availability: Availability;
  budget: number;
};

export const useQuestionnaireStore = defineStore('questionnaire', {
  state: (): { answers: Answers; currentStep: number } => ({
    answers: {
      learningGoals: [],
      language: '',
      ageGroup: '',
      goalTimeline: '',
      topicFocus: '',
      startingLevel: '',
      tutorLanguage: [],
      availability: {
        days: [],
        times: [],
      },
      budget: 0,
    },
    // Update currentStep to work with the combined flow: 0=registration, 1=welcome, 2+=questionnaire
    currentStep: 0,
  }),
  actions: {
    setLearningGoals(goals: string[]) {
      this.answers.learningGoals = goals;
    },
    setLanguage(language: string) {
      this.answers.language = language;
    },
    setAgeGroup(ageGroup: string) {
      this.answers.ageGroup = ageGroup;
    },
    setGoalTimeline(timeline: string) {
      this.answers.goalTimeline = timeline;
    },
    setTopicFocus(topic: string) {
      this.answers.topicFocus = topic;
    },
    setStartingLevel(level: string) {
      this.answers.startingLevel = level;
    },
    setTutorLanguage(languages: string[]) {
      this.answers.tutorLanguage = languages;
    },
    setAvailability(availability: { days: string[], times: string[] }) {
      this.answers.availability = availability;
    },
    setBudget(budget: number) {
      this.answers.budget = budget;
    },
    nextStep() {
      this.currentStep++;
    },
    prevStep() {
      if (this.currentStep > 1) {
        this.currentStep--;
      }
    },
    reset() {
      this.answers = {
        learningGoals: [],
        language: '',
        ageGroup: '',
        goalTimeline: '',
        topicFocus: '',
        startingLevel: '',
        tutorLanguage: [],
        availability: {
          days: [],
          times: [],
        },
        budget: 0,
      };
      this.currentStep = 0; // Reset to beginning of flow
    },
  },
});
