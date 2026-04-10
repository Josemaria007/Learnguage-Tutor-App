<template>
  <div class="min-h-screen p-6">
    <div class="max-w-5xl mx-auto">
      <div class="rounded-lg p-6">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <button
              @click="togglePlay"
              class="px-3 py-1 rounded bg-indigo-600 text-white text-sm"
            >
              {{ isPlaying ? "Pause" : "Play" }}
            </button>
            <button @click="prevSlide" class="px-3 py-1 rounded border text-sm">
              Prev
            </button>
            <button @click="nextSlide" class="px-3 py-1 rounded border text-sm">
              Next
            </button>
            <button
              @click="toggleFullScreen"
              class="px-3 py-1 rounded border text-sm"
            >
              Fullscreen
            </button>
          </div>
        </div>

        <div
          ref="canvasWrapper"
          class="relative bg-black rounded overflow-hidden select-none canvas-wrapper"
          @keydown.window="onKey"
          @mouseenter="stopAutoplay"
          @mouseleave="startAutoplay"
          @touchstart="onTouchStart"
          @touchmove.passive="onTouchMove"
          @touchend="onTouchEnd"
          tabindex="0"
        >
          <canvas
            ref="canvas"
            :width="canvasWidth"
            :height="canvasHeight"
            class="w-full block"
            @dblclick="toggleFullScreen"
          ></canvas>

          <div
            class="absolute left-4 bottom-4 bg-black/40 text-white py-1 px-3 rounded"
          >
            <div class="text-sm">
              Slide {{ currentIndex + 1 }} / {{ slides.length }}
            </div>
            <div class="text-xs text-gray-200">
              {{ slides[currentIndex]?.label }}
            </div>
          </div>
        </div>

        <div class="mt-4">
          <div
            class="w-full h-2 bg-gray-200 rounded overflow-hidden"
            @click="seek($event)"
          >
            <div
              :style="{ width: progressPercent + '%' }"
              class="h-full bg-indigo-600 transition-all"
            ></div>
          </div>
        </div>

        <div class="mt-4">
          <div class="flex gap-3 overflow-x-auto py-2">
            <div
              v-for="(s, i) in slides"
              :key="s.id"
              @click="goTo(i)"
              class="flex-none w-28 h-16 rounded overflow-hidden border cursor-pointer relative"
              :class="currentIndex === i ? 'ring-2 ring-indigo-500' : ''"
            >
              <img :src="s.url" class="w-full h-full object-cover" />
              <div
                class="absolute left-1 top-1 text-xs bg-black/40 text-white px-1 rounded"
              >
                {{ i + 1 }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  ref,
  reactive,
  onMounted,
  onBeforeUnmount,
  watch,
  nextTick,
  computed,
} from "vue";

const slides = reactive([
  {
    id: 1,
    url: new URL("@/assets/img/all-img/1.png", import.meta.url).href,
    label: "Slide 1",
  },
  {
    id: 2,
    url: new URL("@/assets/img/all-img/2.png", import.meta.url).href,
    label: "Slide 2",
  },
  {
    id: 3,
    url: new URL("@/assets/img/all-img/3.png", import.meta.url).href,
    label: "Slide 3",
  },
  {
    id: 4,
    url: new URL("@/assets/img/all-img/4.png", import.meta.url).href,
    label: "Slide 4",
  },
  {
    id: 5,
    url: new URL("@/assets/img/all-img/5.png", import.meta.url).href,
    label: "Slide 5",
  },
  {
    id: 6,
    url: new URL("@/assets/img/all-img/6.png", import.meta.url).href,
    label: "Slide 6",
  },
]);

const canvas = ref<HTMLCanvasElement | null>(null);
const canvasWrapper = ref<HTMLElement | null>(null);
const ctx = ref<CanvasRenderingContext2D | null>(null);

const canvasWidth = ref(1200);
const canvasHeight = ref(675); // 16:9

const currentIndex = ref(0);
const isPlaying = ref(true);
const autoplaySeconds = ref(5);
let timer: number | null = null;

const progressPercent = computed(
  () => ((currentIndex.value + 1) / slides.length) * 100
);

const imageCache = new Map<number, HTMLImageElement>();
function preloadImage(url: string, id: number) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    if (imageCache.has(id)) return resolve(imageCache.get(id)!);
    const img = new Image();
    img.onload = () => {
      imageCache.set(id, img);
      resolve(img);
    };
    img.onerror = reject;
    img.src = url;
  });
}

let fadeAlpha = 1;
let fadeTimer: number | null = null;

async function drawCurrentSlide() {
  if (!canvas.value) return;
  if (!ctx.value) ctx.value = canvas.value.getContext("2d")!;

  const c = canvas.value;
  const context = ctx.value!;

  const slide = slides[currentIndex.value];
  const img = await preloadImage(slide.url, slide.id);

  const cw = c.width;
  const ch = c.height;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;

  const canvasRatio = cw / ch;
  const imgRatio = iw / ih;

  let drawW = cw,
    drawH = ch,
    drawX = 0,
    drawY = 0;

  if (imgRatio > canvasRatio) {
    drawH = ch;
    drawW = Math.round(ch * imgRatio);
    drawX = Math.round((cw - drawW) / 2);
  } else {
    drawW = cw;
    drawH = Math.round(cw / imgRatio);
    drawY = Math.round((ch - drawH) / 2);
  }

  fadeAlpha = 0;
  if (fadeTimer) clearInterval(fadeTimer);
  fadeTimer = window.setInterval(() => {
    fadeAlpha += 0.05;
    if (fadeAlpha >= 1) fadeAlpha = 1;
    context.clearRect(0, 0, cw, ch);
    context.globalAlpha = fadeAlpha;
    context.drawImage(img, drawX, drawY, drawW, drawH);
    if (fadeAlpha >= 1 && fadeTimer) clearInterval(fadeTimer);
  }, 30);
}

function nextSlide() {
  currentIndex.value = (currentIndex.value + 1) % slides.length;
  drawCurrentSlide();
}
function prevSlide() {
  currentIndex.value = (currentIndex.value - 1 + slides.length) % slides.length;
  drawCurrentSlide();
}
function goTo(i: number) {
  currentIndex.value = i;
  drawCurrentSlide();
}
function togglePlay() {
  isPlaying.value ? stopAutoplay() : startAutoplay();
}

function startAutoplay() {
  stopAutoplay();
  isPlaying.value = true;
  timer = window.setInterval(nextSlide, autoplaySeconds.value * 1000);
}
function stopAutoplay() {
  if (timer) clearInterval(timer);
  timer = null;
  isPlaying.value = false;
}

function onKey(e: KeyboardEvent) {
  // avoid intercepting arrow keys while typing in inputs
  const target = e.target as HTMLElement | null;
  const tag = target?.tagName?.toUpperCase();
  const isTyping =
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    (target?.isContentEditable ?? false);
  if (isTyping) return;

  if (e.key === "ArrowRight") {
    e.preventDefault();
    nextSlide();
  }
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    prevSlide();
  }
  // reset autoplay interval after manual navigation so timing feels natural
  if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && isPlaying.value) {
    stopAutoplay();
    startAutoplay();
  }
}
function seek(e: MouseEvent) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const pct = (e.clientX - rect.left) / rect.width;
  goTo(Math.floor(pct * slides.length));
}
function toggleFullScreen() {
  if (!document.fullscreenElement) canvasWrapper.value?.requestFullscreen();
  else document.exitFullscreen();
}

function resizeCanvas() {
  if (!canvasWrapper.value) return;
  canvasWidth.value = canvasWrapper.value.clientWidth;
  canvasHeight.value = Math.round((canvasWrapper.value.clientWidth * 9) / 16);
  drawCurrentSlide();
}

onMounted(async () => {
  await nextTick();
  drawCurrentSlide();
  for (const s of slides) preloadImage(s.url, s.id);
  startAutoplay();
  window.addEventListener("resize", resizeCanvas);
  // listen for global keyboard keys so arrows work even in fullscreen
  window.addEventListener("keydown", onKey);
});

onBeforeUnmount(() => {
  stopAutoplay();
  window.removeEventListener("resize", resizeCanvas);
  window.removeEventListener("keydown", onKey);
  if (fadeTimer) clearInterval(fadeTimer);
});

// --- Touch/swipe handling ---
let touchStartX = 0;
let touchStartY = 0;
let touchMoveX = 0;
let touchMoveY = 0;
const SWIPE_THRESHOLD = 50; // px

function onTouchStart(e: TouchEvent) {
  if (!e.touches || e.touches.length === 0) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}

function onTouchMove(e: TouchEvent) {
  if (!e.touches || e.touches.length === 0) return;
  touchMoveX = e.touches[0].clientX;
  touchMoveY = e.touches[0].clientY;
}

function onTouchEnd() {
  const dx = touchMoveX - touchStartX;
  const dy = Math.abs(touchMoveY - touchStartY);
  // ensure horizontal swipe is larger than vertical movement
  if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > dy) {
    if (dx < 0) {
      nextSlide();
    } else {
      prevSlide();
    }
    // reset autoplay interval so users have time on the new slide
    if (isPlaying.value) {
      stopAutoplay();
      startAutoplay();
    }
  }
  // reset
  touchStartX = 0;
  touchStartY = 0;
  touchMoveX = 0;
  touchMoveY = 0;
}
</script>

<style scoped>
canvas {
  display: block;
  width: 100%;
  background: #111;
}
.canvas-wrapper {
  /* allow vertical page scrolling but enable horizontal swipe detection */
  touch-action: pan-y;
}
</style>
