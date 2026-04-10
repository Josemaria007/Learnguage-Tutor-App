<template>
  <div class="flow-form-container h-fit py-20 w-full">
    <!-- Close Icon -->
    <button
        @click="$emit('close')"
        class="float-right text-gray-900 hover:text-red-500 py-4 px-14 md:px-20 md:text-2xl text-lg"
        aria-label="Close"
    >
      ✖
    </button>

    <div v-if="isLoading" class="w-full flex flex-col items-center justify-center h-full">
      <img
          src="assets/img/logo/logo-light-sm.png"
          alt="Loading..."
          class="w-20 h-20 animate-pulse"
      />
      <p class="mt-2 text-gray-500">Loading...</p>
    </div>

    <div v-else class="w-full px-8 sm:px-16 md:px-32 items-center h-full flex mb-5">
      <form
          @submit.prevent="submitQuiz"
          class="space-y-8 w-full"
          v-if="!quizSubmitted"
      >
        <transition name="fade" mode="out-in">
          <!-- Setup Screen -->
          <div v-if="currentStep === 0" class="step space-y-8">
            <div class="space-y-4">
              <FormLabel label="Subject" for-id="subject" is-required/>
              <select
                  id="subject"
                  v-model="quizData.subject"
                  class="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300 !block"
              >
                <option value="" disabled>Select a subject</option>
                <option
                    v-for="subject in subjects"
                    :key="subject"
                    :value="subject"
                >
                  {{ subject }}
                </option>
              </select>
              <p v-if="errors.subject" class="text-red-500 text-sm italic">
                {{ errors.subject }}
              </p>
            </div>

            <div class="space-y-4">
              <FormLabel label="Difficulty" for-id="difficulty" is-required/>
              <div class="flex space-x-4">
                <button
                    type="button"
                    v-for="level in ['Easy', 'Medium', 'Hard']"
                    :key="level"
                    class="px-4 py-2 rounded-md"
                    :class="
                    quizData.difficulty === level
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-700'
                  "
                    @click="quizData.difficulty = level"
                >
                  {{ level }}
                </button>
              </div>
              <p v-if="errors.difficulty" class="text-red-500 text-sm italic">
                {{ errors.difficulty }}
              </p>
            </div>

            <div class="space-y-4">
              <FormLabel label="Email Address" for-id="email"/>
              <TextInput
                  id="email"
                  type="email"
                  v-model="quizData.email"
                  placeholder="Enter your email address..."
              />
              <p v-if="errors.email" class="text-red-500 text-sm italic">
                {{ errors.email }}
              </p>
            </div>

            <button
                type="button"
                @click="startQuiz"
                class="quiz-btn w-full"
                :disabled="!quizData.subject || !quizData.difficulty"
            >
              Start Quiz
            </button>
          </div>

          <!-- Quiz Questions -->
          <div
              v-else-if="currentStep > 0 && currentStep <= questionsDatabase.length"
              class="step space-y-8"
          >
            <div class="space-y-4">
              <h2 class="text-xl md:text-2xl font-bold">
                Question {{ currentStep }} of {{ questionsDatabase.length }}
              </h2>
              <p class="text-lg md:text-xl">
                {{ currentQuestion?.question_text }}
              </p>
            </div>

            <div class="space-y-4">
              <div
                  v-for="(option, index) in currentQuestion?.options"
                  :key="index"
                  class="border rounded-md p-4 cursor-pointer transition-all duration-200"
                  :class="{
                  'border-blue-500 bg-blue-50':
                    userAnswers[currentStep - 1] === option,
                  'border-gray-300 hover:border-blue-300':
                    userAnswers[currentStep - 1] !== option,
                }"
                  @click="selectAnswer(option)"
              >
                {{ option }}
              </div>
            </div>
          </div>
        </transition>

        <!-- Navigation Buttons -->
        <div class="flex justify-between mt-6" v-if="currentStep > 0">
          <!-- Previous Button -->
          <button
              type="button"
              @click="prevStep"
              :disabled="loading"
              v-if="currentStep > 1"
              class="default-btn"
          >
            Previous
          </button>
          <div v-else></div>

          <!-- Next Button -->
          <button
              type="button"
              @click="nextStep"
              :disabled="loading"
              v-if="currentStep < questionsDatabase.length"
              class="default-btn"
          >
            Next
          </button>

          <!-- Submit Button -->
          <button
              type="submit"
              :disabled="loading || !allQuestionsAnswered"
              v-if="currentStep === questionsDatabase.length"
              class="default-btn"
          >
            Submit Quiz
          </button>
        </div>
      </form>

      <!-- Results Screen -->
      <div v-else class="space-y-8 w-full">
        <div class="text-center space-y-4">
          <h2 class="text-2xl md:text-3xl font-bold">Quiz Results</h2>
          <p class="text-xl">
            You scored
            <span class="font-bold"
            >{{ score }} out of {{ questionsDatabase.length }}</span
            >
          </p>
          <p class="text-lg">
            {{
              score === questionsDatabase.length
                  ? "Perfect score! Great job!"
                  : score >= questionsDatabase.length / 2
                      ? "Good effort!"
                      : "Keep practicing!"
            }}
          </p>
        </div>

        <div class="space-y-6 mt-8">
          <h3 class="text-xl font-semibold">Review Your Answers</h3>

          <div
              v-for="(question, index) in questionsDatabase"
              :key="question.id"
              class="border rounded-md p-4 space-y-4"
          >
            <div class="flex justify-between">
              <h4 class="font-medium">Question {{ index + 1 }}</h4>
              <span
                  :class="
                  userAnswers[index] === question.correct_option
                    ? 'text-green-500'
                    : 'text-red-500'
                "
              >
                {{
                  userAnswers[index] === question.correct_option
                      ? "Correct"
                      : "Incorrect"
                }}
              </span>
            </div>

            <p>{{ question.question_text }}</p>

            <div class="space-y-2">
              <div
                  v-for="option in question.options"
                  :key="option"
                  class="p-2 rounded-md"
                  :class="{
                  'bg-green-100 border-green-500 border':
                    option === question.correct_option,
                  'bg-red-100 border-red-500 border':
                    userAnswers[index] === option &&
                    option !== question.correct_option,
                  'bg-gray-50 border-gray-300 border':
                    userAnswers[index] !== option &&
                    option !== question.correct_option,
                }"
              >
                {{ option }}
              </div>
            </div>
          </div>
        </div>

        <button @click="resetQuiz" class="default-btn w-full mt-8">
          Take Another Quiz
        </button>
      </div>
    </div>

    <!-- Add Progress Bar -->
    <ProgressBar
        v-if="!quizSubmitted"
        :currentStep="currentStep"
        :totalSteps="questionsDatabase.length + 1"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import FormLabel from "~/components/partials/form-type/FormLabel.vue";
import TextInput from "~/components/partials/form-type/TextInput.vue";
import ProgressBar from "~/components/partials/form-type/ProgressBar.vue";
import { useToast } from "vue-toastification";
import { getQuizQuestions } from "~/queries/quiz";
import Loader from "~/components/partials/loader.vue";

const toast = useToast();

// Quiz setup data
const currentStep = ref(0);
const loading = ref(false);
const quizSubmitted = ref(false);
const userAnswers = ref<string[]>([]);
const score = ref(0);
const isLoading = ref(false);

const quizData = ref<QuizData>({
  subject: "",
  difficulty: "",
  email: "",
  quantity: 5
});

const errors = ref<Partial<QuizData>>({});

// Available subjects
const subjects = [
  "Mathematics",
  "French",
  "Yoruba",
  "Spanish",
  "Igbo",
  "English",
  "IELTS",
];

// Quiz questions data structure
interface QuizQuestion {
  id: string;
  question_text: string;
  options: string[];
  correct_option: string;
  subject_tag: string | null;
}

interface QuizData {
  subject: string;
  difficulty: string;
  email: string;
  quantity: number;
}

const questionsDatabase = ref<QuizQuestion[]>([]);

// Current question based on currentStep
const currentQuestion = computed(() => {
  if (currentStep.value === 0 || currentStep.value > questionsDatabase.value.length) {
    return null;
  }
  return questionsDatabase.value[currentStep.value - 1];
});

// Check if all questions have been answered
const allQuestionsAnswered = computed(() => {
  return (
      userAnswers.value.length === questionsDatabase.value.length &&
      !userAnswers.value.includes("")
  );
});

// Start the quiz after setup
const startQuiz = async () => {
  // Validate form
  errors.value = {} as QuizData;

  if (!quizData.value.subject) {
    errors.value.subject = "Please select a subject";
    return;
  }

  if (!quizData.value.difficulty) {
    errors.value.difficulty = "Please select a difficulty level";
    return;
  }

  if (quizData.value.email && !validateEmail(quizData.value.email)) {
    errors.value.email = "Please enter a valid email address";
    return;
  }

  try {
    isLoading.value = true;
    const response = await getQuizQuestions(quizData.value);

    if (response.status === 200) {
      questionsDatabase.value = response.data as QuizQuestion[];

      // Initialize user answers array
      userAnswers.value = Array(questionsDatabase.value.length).fill(null);

      // Move to first question
      currentStep.value = 1;

      isLoading.value = false;

    } else {
      toast.error("Sorry, an error occurred while getting questions for you.");
      // console.error('Error getting questions:', response);
      isLoading.value = false;
    }

  } catch (error) {
    toast.error("Sorry, an error occurred while getting questions for you.");
    // console.error('Error getting questions:', error);
    isLoading.value = false;
  }
};

// Select an answer for the current question
const selectAnswer = (option: string) => {
  userAnswers.value[currentStep.value - 1] = option;
};

// Navigation functions
const nextStep = () => {
  if (currentStep.value < questionsDatabase.value.length) {
    currentStep.value++;
  }
};

const prevStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
};

// Submit the quiz
const submitQuiz = () => {
  if (!allQuestionsAnswered.value) {
    toast.warning("Please answer all questions before submitting.");
    return;
  }

  loading.value = true;

  // Calculate score
  score.value = userAnswers.value.reduce((total, answer, index) => {
    return total + (answer === questionsDatabase.value[index].correct_option ? 1 : 0);
  }, 0);

  // In a real application, you would send the results to the server here
  setTimeout(() => {
    loading.value = false;
    quizSubmitted.value = true;
    toast.success("Quiz submitted successfully!");
  }, 1000);
};

// Reset the quiz
const resetQuiz = () => {
  currentStep.value = 0;
  quizData.value = {
    email: "",
    subject: "",
    difficulty: "",
    quantity: 5
  };
  userAnswers.value = [];
  questionsDatabase.value = [];
  quizSubmitted.value = false;
  score.value = 0;
};

// Email validation
const validateEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Touch swipe functionality
onMounted(() => {
  let touchStartX = 0;
  let touchEndX = 0;

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    touchEndX = e.changedTouches[0].clientX;
    handleSwipe();
  };

  const handleSwipe = () => {
    if (currentStep.value === 0 || quizSubmitted.value) return;

    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
      // Swipe left to next
      if (currentStep.value < questionsDatabase.value.length) {
        nextStep();
      }
    }

    if (touchEndX > touchStartX + swipeThreshold) {
      // Swipe right to previous
      if (currentStep.value > 1) {
        prevStep();
      }
    }
  };

  document.addEventListener("touchstart", handleTouchStart, false);
  document.addEventListener("touchend", handleTouchEnd, false);
});
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.step {
  width: 100%;
  top: 0;
  left: 0;
}

.quiz-btn {
  @apply px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed;
}
</style>
