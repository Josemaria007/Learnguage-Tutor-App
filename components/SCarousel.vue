<template>
  <div class="px-10 py-5 flex justify-center bg-white">
    <div class="relative overflow-hidden w-full">
      <Carousel class="w-full relative">
        <CarouselContent
            class="flex items-center gap-4 animate-loop-infinite"
            style="--speed: 105s;"
        >
          <!-- Original Items -->
          <!-- Carousel Items -->
          <CarouselItem class="basis-1/2 md:basis-1/6"
                        v-for="(item, index) in carouselItems"
                        :key="index"
          >
            <div
                @click="navigateTo(item.url)"
                class="cursor-pointer p-2 bg-white hover:bg-red-100 transition-all duration-300 rounded-md flex flex-col items-center">
              <Icon :icon="item.icon" class="w-16 h-16" :class="item.color"/>
              <span class="text-lg font-semibold mt-3">{{ item.label }}</span>
            </div>
          </CarouselItem>

          <!-- Duplicate Items for Infinite Scroll -->
          <!-- These are duplicates of the above items -->
          <CarouselItem class="basis-1/2 md:basis-1/6"
                        v-for="(item, index) in carouselItems"
                        :key="'duplicate-' + index"
          >
            <div
                @click="navigateTo(item.url)"
                class="cursor-pointer p-2 bg-white hover:bg-red-100 transition-all duration-300 rounded-md flex flex-col items-center">
              <Icon :icon="item.icon" class="w-16 h-16" :class="item.color"/>
              <span class="text-lg font-semibold mt-3">{{ item.label }}</span>
            </div>
          </CarouselItem>
        </CarouselContent>
      </Carousel>
    </div>
  </div>
</template>

<script>
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {Icon} from "@iconify/vue";

export default {
  name: "SCarousel",
  components: {CarouselContent, CarouselItem, Carousel, Icon},
  methods: {
    navigateTo(url) {
      window.location.href = url;
    }
  },
  data() {
    return {
      carouselItems: [
        {label: "Yoruba", icon: "akar-icons:language", color: "text-yellow-500", url: "/classes/yoruba"},
        {label: "English", icon: "mdi:alphabetical", color: "text-green-500", url: "/classes/english"},
        {label: "French for Kids", icon: "arcticons:ma-french-bank", color: "text-blue-500", url: "/classes/french-kids"},
        {label: "Spanish", icon: "fxemoji:spanishflag", color: "text-red-500", url: "/classes/spanish"},
        {label: "IELTS", icon: "mdi:certificate", color: "text-green-500", url: "/classes/ielts"},
        {label: "TEF", icon: "mdi:certificate", color: "text-purple-500", url: "/classes/tef"},
        {label: "Igbo", icon: "iconoir:african-tree", color: "text-yellow-500", url: "/classes/igbo"},
        {label: "Mathematics", icon: "mdi:calculator", color: "text-blue-500", url: "/classes/mathematics"},
      ],
    };
  }
};
</script>
