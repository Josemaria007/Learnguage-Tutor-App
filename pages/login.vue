<template>
  <link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
/>

  <div v-if="!isAuthenticated">
    <!-- Start Page Title Area -->
    <section class="page-title-area item-bg1">
      <div class="container">
        <div class="page-title-content">
          <h2>Welcome Back!</h2>
          <p>Sign in to your account to continue your journey with us.</p>
        </div>
      </div>
    </section>
    <!-- End Page Title Area -->

    <!-- Start Sign In Area -->
    <div class="sign-in-area ptb-100">
      <div class="container">
        <div class="edu-contact-title lg:pl-80">
          <h2><span class="shape02">Sign In</span> to Your Account</h2>
          <p>Enter your credentials below to access your account.</p>
        </div>

        <div class="col-lg-6 col-md-12 mx-auto">
          <div class="sign-in-form">
            <form id="signInForm" @submit.prevent="handleSignIn">
              <div class="row">
                <!-- Email -->
                <div class="col-lg-12 col-md-12">
                  <div class="form-group">
                    <input
                        type="email"
                        name="email"
                        class="form-control"
                        v-model="signInData.email"
                        required
                        data-error="Please enter your email"
                        placeholder="Email Address"
                    />
                    <div class="help-block with-errors"></div>
                  </div>
                </div>

                 <!-- Password -->
<div class="col-lg-12 col-md-12">
  <div class="form-group" style="position: relative;">
    <input
      :type="showPassword ? 'text' : 'password'"
      name="password"
      class="form-control pr-10"
      v-model="signInData.password"
      required
      data-error="Please enter your password"
      placeholder="Password"
    />
    <i
      class="fa"
      :class="showPassword ? 'fa-eye-slash' : 'fa-eye'"
      @click="togglePasswordVisibility"
      style="
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        cursor: pointer;
        padding: 6px;
        border-radius: 50%;
        transition: background-color 0.3s ease;
      "
      @mouseover="hovering = true"
      @mouseleave="hovering = false"
      :style="hovering ? 'background-color: rgba(0,0,0,0.05);' : ''"
    ></i>
    <div class="help-block with-errors"></div>
  </div>
</div>


                <div class="text-main flex justify-end py-2">
                  <span @click="router.push('/forgot-password')" class="cursor-pointer">Forgot Password?</span>
                </div>

                <div class="col-lg-12 col-md-12">
                  <button type="submit" class="default-btn" :disabled="isLoading">

                    <span v-if="!isLoading"><i class='bx bx-log-in pr-1'></i>Sign In</span>
                    <Loader v-else/>
                  </button>
                  <div id="msgSubmit" class="h3 text-center hidden"></div>
                  <div class="clearfix"></div>
                </div>
                
                <div class="col-lg-12 col-md-12 mt-3 text-center">
                  <p>Are you a tutor? <NuxtLink to="/tutor-login" class="text-main font-weight-bold">Sign in here</NuxtLink></p>
                  <p class="mt-2 text-sm">Registered for TEF/TCF? <NuxtLink to="/forgot-password?claim=true" class="text-main font-weight-bold">Set up your password here</NuxtLink></p>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    <!-- End Sign In Area -->
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { authMethods } from "~/queries/auth";
import Loader from "~/components/partials/loader.vue";
import { useToast } from 'vue-toastification';
import { useRouter } from 'vue-router';
import { useAuthStore } from "~/store/account";

const toast = useToast()
const router = useRouter();
const authStore = useAuthStore();

const isLoading = ref(false);
const isAuthenticated = ref(authStore.isAuthenticated);
const signInData = ref({
  email: '',
  password: '',
});

onBeforeMount(() => {
  if (authStore.isAuthenticated) {
    router.replace('/dashboard/account');
  }
})

const showPassword = ref(false);
const hovering = ref(false);

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};


const handleSignIn = async () => {
  if (signInData.value.password.length >= 6) {
    isLoading.value = true;
    try {
      // console.log('Sign In Data:', signInData.value);

      await authMethods.login(signInData.value);

      // Redirect to account page
      await router.replace('/dashboard/account');

    } catch (error) {
      // TODO: Get Error Type
      toast.error(error.message)
    }

    isLoading.value = false;
  }
};
</script>

