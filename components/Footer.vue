<template>
  <footer class="edu-footer-area">
    <div class="container">
      <div class="footer-top-area ptb-100">
        <div class="row">
          <!-- About Learnguage Section -->
          <div class="col-lg-4 col-md-6 col-sm-6">
            <div class="single-footer-widget">
              <a href="/" class="logo">
                <img src="assets/img/logo/logo-light-sm.png" class="w-[76px] h-[76px]" alt="Learnguage logo">
              </a>
              <p>Learnguage offers flexible, high-quality language, skill, and academic courses, empowering individuals to learn at their own pace, anytime, anywhere.</p>
              <ul class="social-links">
                <li><a href="https://facebook.com/learnguage" target="_blank"><i class='bx bxl-facebook'></i></a></li>
                <li><a href="https://twitter.com/learnguage" target="_blank"><i class='bx bxl-twitter'></i></a></li>
                <li><a href="https://linkedin.com/company/learnguage" target="_blank"><i class='bx bxl-linkedin'></i></a></li>
                <li><a href="https://instagram.com/learnguage" target="_blank"><i class='bx bxl-instagram'></i></a></li>
              </ul>
            </div>
          </div>

          <!-- Links Section -->
          <div class="col-lg-2 col-md-6 col-sm-6">
            <div class="single-footer-widget pl-5">
              <h3>Links</h3>
              <ul class="links-list">
                <li><a href="/">Home</a></li>
                <li><a href="/about">About Us</a></li>
<!--                <li><a href="/pricing">Pricing</a></li>-->
<!--                <li><a href="/courses">Courses</a></li>-->
                <li><a href="/contact">Contact Us</a></li>
                <li><a href="/articles">Articles</a></li>
                <li><a href="/join-our-team">Join Our Team</a></li>
                <li><a href="/become-a-tutor">Become a Tutor</a></li>
              </ul>
            </div>
          </div>

          <!-- Legal Section -->
          <div class="col-lg-2 col-md-6 col-sm-6">
            <div class="single-footer-widget">
              <h3>Legal</h3>
              <ul class="links-list">
                <li><a href="/legal">Legal Notice</a></li>
                <li><a href="/terms-of-use">Terms of Use</a></li>
                <li><a href="/terms-and-conditions">Terms & Conditions</a></li>
                <li><a href="/payment-methods">Payment Methods</a></li>
                <li><a href="/privacy-policy">Privacy Policy</a></li>
              </ul>
            </div>
          </div>

          <!-- Newsletter Section -->
          <div class="col-lg-4 col-md-6 col-sm-6">
            <div class="single-footer-widget">
              <h3>Newsletter</h3>
              <div class="footer-newsletter-info">
                <p>Join over <span>1200</span> learners receiving updates on new courses, events, and promotions.</p>
                <form class="newsletter-form" data-toggle="validator">
                  <label><i class='bx bx-envelope-open'></i></label>
                  <input type="email" class="input-newsletter" placeholder="Enter your email address" name="EMAIL" required autocomplete="off">
                  <button type="submit" class="default-btn"><i class='bx bx-paper-plane'></i> Subscribe Now</button>
                  <div id="validator-newsletter2" class="form-result"></div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="pr-line"></div>

      <!-- Footer Bottom Area -->
      <div class="footer-bottom-area">
        <p>&copy; Copyright {{ new Date().getFullYear() }} | <a href="/" target="_blank">Learnguage</a> | All Rights Reserved</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>

<style scoped>
/* Add any required CSS styles here */
</style>
