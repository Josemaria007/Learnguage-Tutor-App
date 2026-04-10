<template>
  <div class="edu-faq-area sectionBg15 ptb-100">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6 col-md-12">
          <div class="edu-faq-content">
            <p class="sub-title">FAQs</p>
            <h2>General <span class="shape02">Questions</span></h2>
          </div>
        </div>
      </div>
    </div>
    <div class="px-2 -my-20">
      <Carousel
          v-bind="carouselConfig"
          :height="600"
          :breakpoints="{
                  0: { itemsToShow: 1 },
                  768: { itemsToShow: 1 },
                  1024: { itemsToShow: 3 }
                }"
      >
        <Slide v-for="page in pages" :key="page.id">
          <div class="carousel__item">
            <img
                :src="page.imgSrc"
                alt=""
                class="bg-accent lg:w-[25vw] h-[30vh] rounded-lg object-cover mx-auto"
            />
            <!--            <p class="w-full px-5 md:px-0 md:w-80 lg:w-[25vw] text-sm py-2">{{ page.title }}</p>-->
          </div>
        </Slide>
        <template #addons>
          <Navigation/>
          <Pagination/>
        </template>
      </Carousel>
    </div>
  </div>
</template>

<script setup lang="ts">
import img1 from '@/assets/img/faqs/tef/1.png'
import img2 from '@/assets/img/faqs/tef/2.png'
import img3 from '@/assets/img/faqs/tef/3.png'
import img4 from '@/assets/img/faqs/tef/4.png'
import img5 from '@/assets/img/faqs/tef/5.png'
import img6 from '@/assets/img/faqs/tef/6.png'
import img7 from '@/assets/img/faqs/tef/7.png'
import img8 from '@/assets/img/faqs/tef/8.png'
import img9 from '@/assets/img/faqs/tef/9.png'
import img10 from '@/assets/img/faqs/tef/10.png'
import img11 from '@/assets/img/faqs/tef/11.png'
import img12 from '@/assets/img/faqs/tef/12.png'
import img13 from '@/assets/img/faqs/tef/13.png'
import img14 from '@/assets/img/faqs/tef/14.png'
import {Carousel, Navigation, Pagination, Slide} from "vue3-carousel";
import 'vue3-carousel/carousel.css'

const carouselConfig = {
  itemsToShow: 3,
  wrapAround: true,
}

const pages = [
  {id: 1, title: 'What is TEF?', imgSrc: img1},
  {id: 2, title: 'What is TEF?', imgSrc: img2},
  {id: 3, title: 'What is TEF?', imgSrc: img3},
  {id: 4, title: 'What is TEF?', imgSrc: img4},
  {id: 5, title: 'What is TEF?', imgSrc: img5},
  {id: 6, title: 'What is TEF?', imgSrc: img6},
  {id: 7, title: 'What is TEF?', imgSrc: img7},
  {id: 8, title: 'What is TEF?', imgSrc: img8},
  {id: 9, title: 'What is TEF?', imgSrc: img9},
  {id: 10, title: 'What is TEF?', imgSrc: img10},
  {id: 11, title: 'What is TEF?', imgSrc: img11},
  {id: 12, title: 'What is TEF?', imgSrc: img12},
  {id: 13, title: 'What is TEF?', imgSrc: img13},
  {id: 14, title: 'What is TEF?', imgSrc: img14},
];
</script>

<style scoped>
</style>