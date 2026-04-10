<template>
  <div v-if="!showQuizForm" class="edu-banner-area banner01">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-lg-6 col-md-12">
          <div class="edu-banner-content mt-2">
            <h1>Skills for Today, <span class="shape01">Confidence</span> for Life</h1>
            <p>Explore our language classes designed for all levels. Whether you are a beginner
              or intermediate learner, you will find the perfect class!
              </p>

            <!--            <div class="subscribe-inner-area mb-12">-->
            <!--              <form class="newsletter-form" data-toggle="validator">-->
            <!--                <label><i class='bx bx-envelope-open'></i></label>-->
            <!--                <input type="text" class="input-newsletter" placeholder="Enter your mail" name="EMAIL" required autocomplete="off">-->
            <!--                <button type="submit" class="default-btn">Get Started Now</button>-->
            <!--                <div id="validator-newsletter1" class="form-result"></div>-->
            <!--              </form>-->
            <!--            </div>-->

            <div class="mb-12 space-y-2 md:space-y-0 space-x-0 md:space-x-2">
              <a href="/trial" class="default-btn">Book a Trial Class</a>
              <button @click="showQuizForm = true" class="default-btn">Take a Short Quiz</button>
            </div>
          </div>
        </div>
        <div class="col-lg-6 col-md-12">
          <div class="edu-banner-image">
            <img src="assets/img/custom/a-boy.png" alt="banner-img" style="max-height: 700px; width: auto;">
          </div>
        </div>
      </div>
    </div>
  </div>
  <QuizForm v-if="showQuizForm" @close="showQuizForm = false" />
</template>
<script setup lang="ts">
import QuizForm from "~/components/partials/forms/QuizForm.vue";

const showQuizForm = ref(false);
</script>