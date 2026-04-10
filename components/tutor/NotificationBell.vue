<template>
  <div class="relative">
    <button
      @click="toggleDropdown"
      class="relative p-2 rounded-xl hover:bg-gray-100 transition-all group"
      :class="{ 'bg-gray-100': isOpen }"
    >
      <Icon
        icon="mdi:bell"
        class="w-6 h-6 text-gray-600 group-hover:text-gray-900 transition-colors"
        :class="{ 'text-gray-900': isOpen }"
      />
      <span
        v-if="notificationCount > 0"
        class="absolute top-1 right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 text-xs font-bold text-white bg-red-500 rounded-full ring-2 ring-white animate-pulse"
      >
        {{ notificationCount > 9 ? "9+" : notificationCount }}
      </span>
    </button>

    <!-- Dropdown -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0 translate-y-1"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 translate-y-1"
      >
        <div
          v-if="isOpen"
          ref="dropdown"
          class="fixed z-50"
          :style="dropdownPosition"
        >
          <NotificationList />
        </div>
      </Transition>
    </Teleport>

    <!-- Backdrop -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity ease-out duration-200"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity ease-in duration-150"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="isOpen"
          @click="closeDropdown"
          class="fixed inset-0 z-40 bg-black/10"
        ></div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { Icon } from "@iconify/vue";
import NotificationList from "~/components/tutor/NotificationList.vue";

const props = defineProps({
  notificationCount: {
    type: Number,
    default: 3,
  },
});

const isOpen = ref(false);
const dropdown = ref<HTMLElement | null>(null);
const buttonPosition = ref({ top: 0, left: 0 });

const dropdownPosition = computed(() => {
  return {
    top: `${buttonPosition.value.top}px`,
    left: `${buttonPosition.value.left}px`,
  };
});

const toggleDropdown = (event: Event) => {
  const button = event.currentTarget as HTMLElement;
  const rect = button.getBoundingClientRect();

  // Position dropdown below the button, aligned to the right
  buttonPosition.value = {
    top: rect.bottom + 8,
    left: rect.right - 384, // 384px = w-96 width
  };

  isOpen.value = !isOpen.value;
};

const closeDropdown = () => {
  isOpen.value = false;
};

// Close dropdown when clicking outside
const handleClickOutside = (event: MouseEvent) => {
  if (dropdown.value && !dropdown.value.contains(event.target as Node)) {
    const button = document.querySelector("button") as HTMLElement;
    if (button && !button.contains(event.target as Node)) {
      closeDropdown();
    }
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside);
});
</script>
