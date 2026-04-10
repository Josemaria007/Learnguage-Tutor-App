<template>
  <div>
    <!-- Animated background -->
    <div class="min-h-screen bg-blue-200 relative overflow-hidden">
      <!-- Floating background elements -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 text-6xl animate-bounce">🌟</div>
        <div class="absolute top-20 right-20 text-4xl animate-pulse">📚</div>
        <div class="absolute bottom-20 left-20 text-5xl animate-bounce delay-1000">🎓</div>
        <div class="absolute bottom-10 right-10 text-3xl animate-pulse delay-500">✨</div>
      </div>

      <div class="relative z-10 p-6">
        <!-- Page title -->
        <div class="text-center mb-8" v-if="!selectedTeacher">
          <h1
              class="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-[#0A6CCF] bg-clip-text text-transparent py-2"
          >
            🌟 Find Your Amazing Teacher! 🌟
          </h1>
          <p class="text-xl text-gray-700 font-medium">
            Choose the perfect teacher to help you learn and grow!
          </p>
        </div>

        <div v-if="isLoading" class="loader-container mb-20">
          <div class="loader">
            <div class="glow-effect"></div>
          </div>
          <div class="loading-text">
            Loading
            <div class="dots flex justify-center">
              <div class="dot"></div>
              <div class="dot"></div>
              <div class="dot"></div>
            </div>
          </div>
        </div>

        <div v-if="allTeachers.length === 0 && !isLoading" class="text-center py-8">
          <p class="text-2xl text-gray-700 font-medium">
            No tutors found for this subject.
          </p>
        </div>

        <!-- Teacher cards grid -->
        <div
            v-if="!selectedTeacher && !isLoading"
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-8"
        >
          <div
              v-for="teacher in allTeachers"
              :key="teacher.name"
              @click="selectTeacher(teacher, $event)"
              :class="[
              'teacher-card',
              'cursor-pointer',
              'rounded-xl',
              'p-6',
              'text-center',
              'text-white',
              'relative',
              'overflow-hidden',
              selectedTeacher?.name === teacher.name ? 'selected' : ''
            ]"
          >
            <!-- Sparkle effect for selected card -->
            <div v-if="selectedTeacher?.name === teacher.name" class="absolute top-2 right-2">
              <span class="star text-2xl">⭐</span>
            </div>

            <div class="relative z-10">
              <img
                  :src="teacher.profileURL"
                  :alt="teacher.name"
                  class="rounded-full w-20 h-20 mx-auto mb-4 object-cover border-4 border-white shadow-lg"
              />
              <h2 class="text-xl font-bold mb-2">{{ teacher.name }}</h2>
              <div class="mb-3">
                <span class="price-tag">💰 ${{ teacher.price }}/hr</span>
              </div>
              <div class="flex justify-center space-x-1 mb-2">
                <span
                    v-for="i in 5"
                    :key="i"
                    class="text-yellow-300 text-lg"
                >
                  ⭐
                </span>
              </div>
              <p class="text-sm text-white mb-4">
                {{ getTeacherEmoji(teacher.subject) }} Expert Teacher
              </p>
              <!-- Always-visible (truncated) description on card -->
              <p class="text-sm text-white h-16 overflow-hidden">
                {{ teacher.description }}
              </p>
            </div>

            <!-- Hover glow effect -->
            <div
                class="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-pink-400/20 opacity-0 transition-opacity duration-300 hover:opacity-100 rounded-xl"
            ></div>
          </div>
        </div>

        <!-- Selected teacher details panel -->
        <transition name="fade">
          <div
              v-if="selectedTeacher"
              class="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mx-auto max-w-4xl border-4 border-yellow-300"
          >
            <!-- Close button -->
            <button
                @click="closeDetail"
                class="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-xl font-bold"
            >
              ✕
            </button>

            <div class="flex flex-col lg:flex-row items-center space-y-6 lg:space-y-0 lg:space-x-8">
              <!-- Teacher photo and basic info -->
              <div class="text-center lg:text-left">
                <img
                    :src="selectedTeacher.profileURL"
                    :alt="selectedTeacher.name"
                    class="rounded-full w-32 h-32 object-cover mx-auto lg:mx-0 border-4 border-[#044294] shadow-lg mb-4"
                />
                <div class="flex justify-center lg:justify-start space-x-1 mb-2">
                  <span
                      v-for="i in 5"
                      :key="i"
                      class="text-yellow-400 text-xl"
                  >
                    ⭐
                  </span>
                </div>
              </div>

              <!-- Teacher details -->
              <div class="flex-1 text-center lg:text-left">
                <h2 class="text-3xl font-bold text-gray-800 mb-2">
                  {{ selectedTeacher.name }} {{ getTeacherEmoji(selectedTeacher.subject) }}
                </h2>
                <p class="text-gray-700 mb-4 text-lg leading-relaxed">
                  {{ selectedTeacher.description }}
                </p>

                <!-- Price highlight -->
                <div class="mb-6">
                  <span class="price-tag text-lg">
                    💰 Only ${{ selectedTeacher.price }}/hour!
                  </span>
                </div>

                <!-- Video section -->
                <div v-if="selectedTeacher.introVideoURL" class="mb-6">
                  <h3 class="font-bold text-gray-800 mb-3 text-lg">
                    🎥 Meet Your Teacher!
                  </h3>
                  <video
                      :src="selectedTeacher.introVideoURL"
                      controls
                      class="w-full rounded-lg shadow-md max-w-md mx-auto lg:mx-0"
                  ></video>
                </div>

                <!-- Book button -->
                <button
                    @click="bookTeacher(selectedTeacher, $event)"
                    class="book-button text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg transform transition-all duration-300 hover:scale-105"
                >
                  🚀 Book {{ selectedTeacher.name }} Now!
                </button>
              </div>
            </div>
          </div>
        </transition>

        <!-- Extra close button if needed -->
        <div class="flex justify-center mt-6">
          <button
              @click="$emit('close')"
              class="text-gray-900 hover:text-red-500 py-4 px-14 md:px-20 md:text-2xl text-lg"
              aria-label="Close"
          >
            ✖
          </button>
        </div>
      </div>
    </div>
  </div>
  <MainFlowForm v-if="showFlowForm" @close="showFlowForm = false" :SubjectIdentifier="props.SubjectIdentifier"
                :selectedTeacher="selectedTeacher!"/>
</template>

<script setup lang="ts">
import {defineProps, ref, onMounted} from 'vue';
import MainFlowForm from "~/components/partials/forms/MainFlowForm.vue";
import type {TeacherDetail} from "~/types/teacher-details";
import {getTutorsBySubject} from "~/queries/class-registrations";
import type {AxiosResponse} from "axios";

const props = defineProps<{
  SubjectIdentifier: string;
}>();

const showFlowForm = ref(false);
const isLoading = ref(true);

onMounted(async () => {
  await getTutors();
});

const getTutors = async () => {
  const response: AxiosResponse = await getTutorsBySubject(props.SubjectIdentifier.toLowerCase());

  allTeachers.value = await response.data as TeacherDetail[];
  isLoading.value = false;
  return;
}

const allTeachers = ref<TeacherDetail[]>([
  {
    subject: 'Mathematics',
    profileURL:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=faces&fit=crop&w=200&h=200',
    name: 'Alice Johnson',
    description:
        "Hi there! I'm Alice and I love making math fun and easy! 🧮 I've helped over 200 students fall in love with numbers. From basic arithmetic to advanced calculus, we'll solve problems together like detectives! 🕵️‍♀️",
    price: 30,
    introVideoURL: 'https://www.w3schools.com/html/mov_bbb.mp4',
  },
  {
    subject: 'Mathematics',
    profileURL:
        'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?crop=faces&fit=crop&w=200&h=200',
    name: 'Brian Kim',
    description:
        'Hey! I’m Brian, your friendly math wizard! ✨ I specialize in making algebra and calculus feel like fun puzzles. My students say I’m the teacher who finally made math "click" for them! Let’s build your confidence together! 💪',
    price: 35,
  },
  {
    subject: 'Physics',
    profileURL:
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?crop=faces&fit=crop&w=200&h=200',
    name: 'Catherine Lee',
    description:
        "Hello future scientist! 🔬 I'm Catherine and I bring physics to life with amazing experiments and real-world examples. Why do things fall? How do rockets fly? Let's discover the amazing world of physics together! 🚀",
    price: 40,
    introVideoURL: 'https://www.w3schools.com/html/movie.mp4',
  },
  {
    subject: 'Chemistry',
    profileURL:
        'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?crop=faces&fit=crop&w=200&h=200',
    name: 'David Nguyen',
    description:
        "Hi there! I'm David, your chemistry coach! ⚗️ I make even the trickiest chemical reactions easy to understand. From mixing colors to understanding molecules, chemistry is like magic - and I'll teach you all the tricks! ✨",
    price: 32,
  },
  {
    subject: 'English',
    profileURL:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=faces&fit=crop&w=200&h=200',
    name: 'Emma Wilson',
    description:
        "Welcome to the world of words! 📚 I'm Emma and I love helping students become amazing writers and readers. Whether it's creative stories or school essays, we'll unlock your writing superpowers together! 🦸‍♀️",
    price: 28,
  },
  {
    subject: 'Science',
    profileURL:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=faces&fit=crop&w=200&h=200',
    name: 'Mike Chen',
    description:
        "Hey young explorers! 🌟 I'm Mike, your science adventure guide! From cool experiments to understanding how our world works, science is everywhere around us. Let's explore, discover, and have fun learning together! 🌍",
    price: 33,
  },
]);

const selectedTeacher = ref<TeacherDetail | null>(null);

function selectTeacher(teacher: TeacherDetail, event: MouseEvent) {
  selectedTeacher.value = teacher;
  createFloatingEmoji('🎉', event.target as HTMLElement);
}

function bookTeacher(teacher: TeacherDetail, event: MouseEvent) {
  createFloatingEmoji('🎊', event.target as HTMLElement);
  createFloatingEmoji('⭐', event.target as HTMLElement);
  createFloatingEmoji('🎉', event.target as HTMLElement);

  // setTimeout(() => {
  //   alert(
  //       `🎉 Awesome choice! You've chosen ${teacher.name}! 🌟\n\nA parent will be contacted shortly to set up your first lesson. Get ready for an amazing learning adventure! 🚀`
  //   );
  // }, 500);

  selectedTeacher.value = teacher
  showFlowForm.value = true
}

// Method to close detail view
function closeDetail() {
  selectedTeacher.value = null;
}

// Helper to get emoji for subject
function getTeacherEmoji(subject: string) {
  const emojis: Record<string, string> = {
    Mathematics: '🧮',
    Physics: '🔬',
    Chemistry: '⚗️',
    English: '📚',
    Science: '🌟',
  };
  return emojis[subject] || '📖';
}

// Function to create floating emojis
function createFloatingEmoji(emoji: string, target: HTMLElement) {
  const floatingEmoji = document.createElement('div');
  floatingEmoji.className = 'floating-emoji';
  floatingEmoji.textContent = emoji;

  const rect = target.getBoundingClientRect();
  floatingEmoji.style.left = rect.left + Math.random() * rect.width + 'px';
  floatingEmoji.style.top = rect.top + Math.random() * rect.height + 'px';

  document.body.appendChild(floatingEmoji);

  setTimeout(() => {
    document.body.removeChild(floatingEmoji);
  }, 3000);
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

* {
  font-family: 'Poppins', sans-serif;
}

.teacher-card {
  background: linear-gradient(135deg, #667eea 0%, #044294 100%);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border: 3px solid transparent;
}

.teacher-card:hover {
  transform: translateY(-8px) scale(1.03);
  box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
  border-color: #fbbf24;
}

.teacher-card.selected {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  transform: translateY(-5px) scale(1.05);
  box-shadow: 0 25px 50px rgba(240, 147, 251, 0.4);
  border-color: #fbbf24;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%,
  100% {
    box-shadow: 0 25px 50px rgba(240, 147, 251, 0.4);
  }
  50% {
    box-shadow: 0 25px 50px rgba(240, 147, 251, 0.6);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(30px);
}

.star {
  color: #fbbf24;
  filter: drop-shadow(0 0 6px #fbbf24);
}

.floating-emoji {
  position: fixed;
  pointer-events: none;
  font-size: 24px;
  animation: floatUp 3s ease-out forwards;
  z-index: 1000;
}

@keyframes floatUp {
  0% {
    opacity: 1;
    transform: translateY(0) rotate(0deg);
  }
  100% {
    opacity: 0;
    transform: translateY(-100px) rotate(360deg);
  }
}

.book-button {
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
  transition: all 0.3s ease;
}

.book-button:hover {
  background: linear-gradient(45deg, #ff5252, #26a69a);
  transform: scale(1.05);
  box-shadow: 0 8px 20px rgba(255, 107, 107, 0.3);
}

.price-tag {
  background: linear-gradient(45deg, #ffd700, #ffed4e);
  color: #333;
  font-weight: bold;
  padding: 8px 16px;
  border-radius: 20px;
  display: inline-block;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
}

/* Loader */
.loader-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.loader {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  position: relative;
  background: conic-gradient(
      from 0deg,
      #667eea 0deg,
      #f093fb 60deg,
      #f5576c 120deg,
      #ff6b6b 180deg,
      #4ecdc4 240deg,
      #ffd700 300deg,
      #667eea 360deg
  );
  animation: spin 1.5s linear infinite;
}

.loader::before {
  content: '';
  position: absolute;
  top: 8px;
  left: 8px;
  right: 8px;
  bottom: 8px;
  background: linear-gradient(135deg, #667eea 0%, #044294 100%);
  border-radius: 50%;
  z-index: 1;
}

.loader::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 12px;
  height: 12px;
  background: linear-gradient(45deg, #ffd700, #ffed4e);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1);
    box-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.2);
    box-shadow: 0 0 30px rgba(255, 215, 0, 1);
  }
}

.loading-text {
  color: white;
  font-size: 18px;
  font-weight: 500;
  text-align: center;
  letter-spacing: 2px;
  text-transform: uppercase;
  opacity: 0.9;
  animation: fadeInOut 2s ease-in-out infinite;
}

@keyframes fadeInOut {
  0%, 100% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
}

.dots {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: linear-gradient(45deg, #f093fb, #f5576c);
  animation: bounce 1.4s ease-in-out infinite both;
}

.dot:nth-child(1) {
  animation-delay: -0.32s;
}

.dot:nth-child(2) {
  animation-delay: -0.16s;
}

.dot:nth-child(3) {
  animation-delay: 0s;
}

@keyframes bounce {
  0%, 80%, 100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  40% {
    transform: scale(1.2);
    opacity: 1;
  }
}

.glow-effect {
  position: absolute;
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%);
  animation: glow 3s ease-in-out infinite;
  z-index: -1;
}

@keyframes glow {
  0%, 100% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.6;
  }
}
</style>
