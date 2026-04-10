<template>
  <div>
    <!-- Page Title Area -->
    <section class="page-title-area item-bg1">
      <div class="container">
        <div class="page-title-content">
          <h2>{{ isClaiming ? 'Set Up Account' : 'Reset Password' }}</h2>
          <p>
            <template v-if="step === 1">
              {{ isClaiming ? 'Enter your registration email to set up your password.' : 'Please enter your email to receive an OTP.' }}
            </template>
            <template v-else-if="step === 2">
              Enter the OTP sent to your email.
            </template>
            <template v-else> Enter your new password below. </template>
          </p>
        </div>
      </div>
    </section>
    <!-- End Page Title Area -->

    <!-- Forgot Password Area -->
    <div class="forgot-password-area ptb-100">
      <div class="container">
        <div class="edu-contact-title lg:pl-80">
          <h2><span class="shape02">{{ isClaiming ? 'Account Setup' : 'Reset Password' }}</span></h2>
        </div>

        <div class="col-lg-6 col-md-12 mx-auto">
          <div class="forgot-password-form">
            <form @submit.prevent="handleSubmit">
              <div class="row">
                <!-- Email Input (Step 1) -->
                <div class="col-lg-12 col-md-12" v-if="step === 1">
                  <div class="form-group">
                    <input
                      type="email"
                      name="email"
                      class="form-control"
                      v-model="forgotPasswordData.email"
                      required
                      data-error="Please enter your email"
                      placeholder="Email Address"
                    />
                    <div class="help-block with-errors"></div>
                  </div>
                  <div
                    v-if="detectedAccountType === 'tutor'"
                    class="text-sm text-main mt-2"
                  >
                    We detected this email belongs to a tutor account — after
                    resetting you'll sign in on the tutor login page.
                  </div>
                </div>

                <!-- OTP Input (Step 2) -->
                <div class="col-lg-12 col-md-12" v-if="step === 2">
                  <div class="py-1">
                    <input
                      type="text"
                      name="otp"
                      class="form-control"
                      v-model="forgotPasswordData.otp"
                      required
                      data-error="Please enter the OTP"
                      placeholder="Enter OTP"
                    />
                    <div class="help-block with-errors"></div>
                  </div>
                  <div class="flex justify-end">
                    <p
                      class="text-sm cursor-pointer"
                      :class="isLoading ? 'text-[#7a7a7a]' : 'text-main'"
                      @click="handleResendOTP"
                    >
                      Resend OTP
                    </p>
                  </div>
                </div>

                <!-- New Password Input (Step 3) -->
                <div class="col-lg-12 col-md-12" v-if="step === 3">
                  <div class="form-group">
                    <input
                      type="password"
                      name="newPassword"
                      class="form-control"
                      v-model="forgotPasswordData.newPassword"
                      required
                      placeholder="New Password"
                    />
                    <div class="help-block with-errors"></div>
                  </div>
                  <div class="form-group">
                    <input
                      type="password"
                      name="confirmPassword"
                      class="form-control"
                      v-model="forgotPasswordData.confirmPassword"
                      required
                      placeholder="Confirm Password"
                    />
                    <div class="help-block with-errors"></div>
                  </div>
                </div>

                <!-- Submit Button -->
                <div class="col-lg-12 col-md-12">
                  <button
                    type="submit"
                    class="default-btn"
                    :disabled="isLoading"
                  >
                    <span v-if="!isLoading">
                      <template v-if="step === 1">{{ isClaiming ? 'Begin Setup' : 'Send OTP' }}</template>
                      <template v-else-if="step === 2">Verify OTP</template>
                      <template v-else>Reset Password</template>
                    </span>
                    <Loader v-else />
                  </button>
                  <div id="msgSubmit" class="h3 text-center hidden"></div>
                  <div class="clearfix"></div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
    <!-- End Forgot Password Area -->
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useToast } from "vue-toastification";
import { useRouter, useRoute } from "vue-router";
import Loader from "~/components/partials/loader.vue";
import { authMethods } from "~/queries/auth";

const toast = useToast();
const router = useRouter();
const route = useRoute();
const isClaiming = computed(() => route.query.claim === "true");

const isLoading = ref(false);
const step = ref(1);
const detectedAccountType = ref("user");

const forgotPasswordData = ref({
  email: "",
  otp: "",
  newPassword: "",
  confirmPassword: "",
});

const handleSubmit = () => {
  if (step.value === 1) {
    handleSendOTP();
  } else if (step.value === 2) {
    handleVerifyOTP();
  } else if (step.value === 3) {
    handleResetPassword();
  }
};

const handleSendOTP = async () => {
  if (!forgotPasswordData.value.email) {
    toast.error("Please enter a valid email address.");
    return;
  }

  isLoading.value = true;
  try {
    const resp: any = await authMethods.forgotPassword(
      forgotPasswordData.value.email.toLowerCase()
    );

    // backend returns account_type to indicate tutor vs user (also handles tutor_profiles)
    const role = resp?.data?.account_type || resp?.account_type;
    if (role) detectedAccountType.value = role;

    toast.success("OTP has been sent to your email.");
    step.value = 2;
  } catch (error: any) {
    toast.error(error.message || "Failed to send OTP. Please try again.");
  } finally {
    isLoading.value = false;
  }
};

const handleVerifyOTP = async () => {
  if (!forgotPasswordData.value.otp) {
    toast.error("Please enter the OTP.");
    return;
  }

  isLoading.value = true;
  try {
    const data = {
      email: forgotPasswordData.value.email.toLowerCase(),
      otp: forgotPasswordData.value.otp,
    };

    const resp: any = await authMethods.verifyOTP(data);
    const role = resp?.data?.account_type || resp?.account_type;
    if (role) detectedAccountType.value = role;

    toast.success("OTP verified successfully.");

    step.value = 3;
  } catch (error: any) {
    toast.error(error.message || "OTP verification failed. Please try again.");
  } finally {
    isLoading.value = false;
  }
};

const handleResetPassword = async () => {
  if (
    !forgotPasswordData.value.newPassword ||
    !forgotPasswordData.value.confirmPassword
  ) {
    toast.error("Please enter both new password and confirm password.");
    return;
  }
  if (
    forgotPasswordData.value.newPassword !==
    forgotPasswordData.value.confirmPassword
  ) {
    toast.error("Passwords do not match.");
    return;
  }

  isLoading.value = true;
  try {
    const data = {
      email: forgotPasswordData.value.email.toLowerCase(),
      newPassword: forgotPasswordData.value.newPassword,
      otp: forgotPasswordData.value.otp,
    };

    const response: any = await authMethods.resetPassword(data);
    // response is the axios response; backend now returns account_type
    const accountType =
      response?.data?.account_type || response?.account_type || "user";

    toast.success("Password has been reset successfully.");
    // Redirect based on account type: tutors go to tutor-login, others to student login
    if ((accountType || "").toString().toLowerCase() === "tutor") {
      await router.push("/tutor-login");
    } else {
      await router.push("/login");
    }
  } catch (error: any) {
    toast.error(error.message || "Failed to reset password. Please try again.");
  } finally {
    isLoading.value = false;
  }
};

const handleResendOTP = async () => {
  if (isLoading.value) return;
  isLoading.value = true;
  try {
    await authMethods.forgotPassword(
      forgotPasswordData.value.email.toLowerCase()
    );
    toast.success("OTP has been resent to your email.");
  } catch (error: any) {
    toast.error(error.message || "Failed to send OTP. Please try again.");
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped></style>
