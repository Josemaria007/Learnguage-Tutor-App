<template>
  <div class="edu-faq-area sectionBg15 ptb-100">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6 col-md-12">
          <div class="edu-faq-content">
            <p class="sub-title">FAQs</p>
            <h2>General <span class="shape02">Questions</span></h2>
          </div>
          <div class="lg:hidden col-lg-6 col-md-12">
            <div class="edu-about-image">
              <img src="@/assets/img/faqs/1.png" alt="banner-img"
                   class="w-full rounded-lg"
              >
            </div>
          </div>
          <div class="accordion edu-faqs-list" id="accordionFlushExample">
            <Accordion type="single" collapsible>
              <!-- Accordion Items with v-for and dynamic data -->
              <template v-for="page in pages" :key="page.id">
                <AccordionItem :value="`item-${page.id}`">
                  <AccordionTrigger class="text-[0.69rem] md:text-lg">{{ page.title }}</AccordionTrigger>
                  <AccordionContent>
                    <img :src="page.imgSrc"
                         class="w-full z-0 rounded-lg"
                         alt="banner-img"
                         loading="eager"
                         style="position: relative; z-index: 0;">
                  </AccordionContent>
                </AccordionItem>
              </template>
            </Accordion>
          </div>
        </div>
        <div class="hidden lg:block col-lg-6 col-md-12">
          <div class="edu-about-image absolute px-5">
            <img src="@/assets/img/faqs/1.png" alt="banner-img"
                 class="w-full rounded-lg"
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import img1 from '@/assets/img/faqs/1.png'
import img2 from '@/assets/img/faqs/2.png'
import img3 from '@/assets/img/faqs/3.png'
import img4 from '@/assets/img/faqs/4.png'
import img5 from '@/assets/img/faqs/5.png'
import img6 from '@/assets/img/faqs/6.png'
import img7 from '@/assets/img/faqs/7.png'
import img8 from '@/assets/img/faqs/8.png'
import img9 from '@/assets/img/faqs/9.png'
import img10 from '@/assets/img/faqs/10.png'
import img11 from '@/assets/img/faqs/11.png'
import img12 from '@/assets/img/faqs/12.png'
import img13 from '@/assets/img/faqs/13.png'
import img14 from '@/assets/img/faqs/14.png'
import img15 from '@/assets/img/faqs/15.png'
import img16 from '@/assets/img/faqs/16.png'

const pages = [
  // {id: 1, title: "Welcome", imgSrc: img1},
  {id: 2, title: "Who is the Online Language School For?", imgSrc: img2},
  {id: 3, title: "I am enrolling my child(ren). What options are available?", imgSrc: img3},
  {id: 4, title: "How many sessions per week and what time?", imgSrc: img4},
  {id: 5, title: "What is the fee for the group class?", imgSrc: img5},
  {id: 6, title: "What is the fee for the one on one class?", imgSrc: img6},
  {id: 7, title: "What's the fee for one class per week for my child(ren)?", imgSrc: img7},
  {id: 8, title: "For how long will this class last?", imgSrc: img8},
  {id: 9, title: "Is there a discount for children of the same parents?", imgSrc: img9},
  {id: 10, title: "Where is the venue/location for this class?", imgSrc: img10},
  {id: 11, title: "I'm in! How do I enroll my children?", imgSrc: img11},
  {id: 12, title: "Is the tuition fee refundable or transferable", imgSrc: img13},
  {id: 13, title: "What should I expect?", imgSrc: img14},
  {id: 14, title: "How long does each class last?", imgSrc: img15},
  {id: 15, title: "How will the schedule suit me?", imgSrc: img16},
  {id: 16, title: "What's the difference between 'Select Tutor and 'Assigned Tutor'?", imgSrc: img12},
];
</script>