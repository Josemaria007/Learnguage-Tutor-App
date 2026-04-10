<template>
  <div class="flow-form-container h-fit py-20 w-full">
    <!-- Close Icon -->
    <button
      @click="$emit('close')"
      class="float-right text-gray-900 hover:text-red-500 py-4 px-14 md:px-20 md:text-2xl text-lg"
      aria-label="Close"
    >
      ✖
    </button>

    <div class="w-full px-8 sm:px-16 md:px-32 items-center h-full flex mb-5">
      <form @submit.prevent="nextStep" class="space-y-8 w-full">
        <transition name="fade" mode="out-in">
          <div :key="currentStep" class="step">
            <!-- Step 1: First Name -->
            <div v-if="currentStep === 0" class="space-y-4">
              <FormLabel label="First Name" for-id="firstName" is-required />
              <TextInput
                id="firstName"
                v-model="formData.firstName"
                placeholder="Type your first name..."
              />
              <p v-if="errors.firstName" class="text-red-500 text-sm italic">
                {{ errors.firstName }}
              </p>
            </div>

            <!-- Step 2: Last Name -->
            <div v-if="currentStep === 1" class="space-y-4">
              <FormLabel label="Last Name" for-id="lastName" is-required />
              <TextInput
                id="lastName"
                v-model="formData.lastName"
                placeholder="Type your last name..."
              />
              <p v-if="errors.lastName" class="text-red-500 text-sm italic">
                {{ errors.lastName }}
              </p>
            </div>

            <!-- Email Address -->
            <div v-if="currentStep === 2" class="space-y-4">
              <FormLabel
                label="What is your email address?"
                for-id="email"
                is-required
              />
              <TextInput
                id="email"
                type="email"
                v-model="formData.email"
                placeholder="Tell Us your email..."
              />
              <p v-if="errors.email" class="text-red-500 text-sm italic">
                {{ errors.email }}
              </p>
            </div>

            <!-- Phone Number -->
            <div v-if="currentStep === 3" class="space-y-4">
              <FormLabel
                label="Your phone number?"
                for-id="phone_number"
                is-required
              />
              <PhoneInputWithLocation
                id="phone_number"
                v-model="formData.email"
                @phone-valid="onPhoneValid"
                placeholder="Type your phone number..."
              />
              <p v-if="errors.phone_number" class="text-red-500 text-sm italic">
                {{ errors.phone_number }}
              </p>
            </div>

            <!-- Password -->
            <div v-if="currentStep === 4" class="space-y-4">
              <div class="space-y-4">
                <FormLabel label="Password" for-id="password" is-required />
                <div class="relative">
                  <TextInput
                    id="password"
                    :type="showPassword ? 'text' : 'password'"
                    v-model="formData.password"
                    placeholder="Enter your password..."
                  />
                  <button
                    type="button"
                    class="absolute right-2 top-2"
                    @click="showPassword = !showPassword"
                    aria-label="Toggle Password Visibility"
                  >
                    👁️
                  </button>
                </div>

                <p v-if="errors.password" class="text-red-500 text-sm italic">
                  {{ errors.password }}
                </p>
              </div>

              <FormLabel
                label="Confirm your password"
                for-id="confirm_password"
                is-required
              />
              <TextInput
                id="password"
                type="text"
                v-model="formData.confirmPassword"
                placeholder="Your password"
              />
              <p
                v-if="
                  errors.password ||
                  formData.confirmPassword !== formData.password
                "
                class="text-red-500 text-sm italic"
              >
                {{ errors.confirmPassword }}
              </p>
            </div>
          </div>
        </transition>

        <!-- Navigation Buttons -->
        <div class="flex justify-between mt-6">
          <!-- Previous Button -->
          <button
            type="button"
            @click="prevStep"
            :disabled="loading"
            v-if="currentStep > 0"
            class="default-btn"
          >
            Previous
          </button>

          <!-- Next Button -->
          <button
            type="button"
            @click="nextStep"
            :disabled="loading"
            v-if="!isLastStep && currentFieldValue?.length >= 2"
            class="default-btn"
          >
            Next
          </button>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="loading"
            v-if="isLastStep && !loading && currentFieldValue?.length >= 2"
            class="default-btn"
          >
            Submit
          </button>

          <!-- Submit Button with Loader -->
          <button
            type="submit"
            :disabled="true"
            v-if="isLastStep && loading && currentFieldValue?.length >= 2"
            class="default-btn flex items-center"
          >
            <Loader />
          </button>
        </div>
      </form>
    </div>
    <!-- Add Progress Bar -->
    <ProgressBar :currentStep="currentStep" :totalSteps="!isLoggedIn ? 5 : 4" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import FormLabel from "~/components/partials/form-type/FormLabel.vue";
import TextInput from "~/components/partials/form-type/TextInput.vue";
import ProgressBar from "~/components/partials/form-type/ProgressBar.vue";
import { useRouter } from "vue-router";
import type { AxiosResponse } from "axios";
import { useAuthStore } from "~/store/account";
import Loader from "~/components/partials/loader.vue";
import { apiMethods } from "~/queries/class-registrations";
import { authMethods } from "~/queries/auth";
import { useToast } from "vue-toastification";
import PhoneInputWithLocation from "~/components/partials/form-type/PhoneInputWithLocation.vue";
import { getIPAddress } from "~/functions/ip_handler";
import { deleteReferralCode, getReferralCode } from "~/store/referral";

const toast = useToast();

const router = useRouter();
const authStore = useAuthStore();
const isLoggedIn = computed(() => authStore.isAuthenticated);

let loading = ref(false);
let showPassword = ref(false);

const formData = ref({
  firstName: authStore.first_name || "",
  lastName: authStore.last_name || "",
  email: authStore.email || "",
  phone_number: authStore.phone_number || "",
  password: "",
  confirmPassword: "",
  ip: "",
  referralCode: getReferralCode(),
});

onMounted(async () => {
  formData.value.ip = (await getIPAddress()) as string;
});

const errors = ref<Partial<typeof formData.value>>({});
const currentStep = ref(0);

// Phone validity flag updated by PhoneInputWithLocation via `phone-valid` event
const isPhoneValid = ref(false);

const onPhoneValid = (valid: boolean) => {
  isPhoneValid.value = valid;
  if (valid) {
    errors.value.phone_number = "";
  }
};

const currentField = computed(() => {
  const keys = Object.keys(formData.value);
  return keys[currentStep.value];
});

const currentFieldValue = computed(
  () => (formData.value as any)[currentField.value]
);

const isLastStep = computed(() => {
  if (isLoggedIn.value) {
    return currentStep.value === 3;
  }

  return currentStep.value === 4;
});

const validateStep = () => {
  const keys = Object.keys(formData.value);
  const currentKey = keys[currentStep.value];
  const value = (formData.value as any)[currentKey];
  if (!value || !value.toString().trim()) {
    (errors.value as any)[currentKey] = "This field is required.";
    return false;
  }

  if (currentStep.value === 4) {
    if (!formData.value.password) {
      errors.value.password = "Password is required.";
      return false;
    } else if (formData.value.password.length < 6) {
      errors.value.password = "Password must be at least 6 characters long.";
      return false;
    } else {
      errors.value.password = "";
    }

    if (!formData.value.confirmPassword) {
      errors.value.confirmPassword = "Please confirm your password.";
      return false;
    } else if (formData.value.confirmPassword !== formData.value.password) {
      errors.value.confirmPassword = "Passwords do not match.";
      return false;
    } else {
      errors.value.confirmPassword = "";
    }
  }

  if (currentStep.value == 3) {
    if (!formData.value.phone_number || !isPhoneValid.value) {
      errors.value.phone_number = "Please enter a valid phone number.";
      return false;
    }
    errors.value.phone_number = "";
  }

  (errors.value as any)[currentKey] = "";
  return true;
};

const nextStep = () => {
  if (validateStep()) {
    if (isLastStep.value) {
      handleSubmit();
    } else {
      currentStep.value++;
    }
  }
};

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--;
  }
};

const handleSubmit = async () => {
  if (validateStep()) {
    loading.value = true;

    if (formData.value.ip == "") {
      formData.value.ip = (await getIPAddress()) as string;
    }

    const registrationData = {
      first_name: formData.value.firstName,
      last_name: formData.value.lastName,
      email: formData.value.email,
      password: formData.value.password,
      phone_number: formData.value.phone_number,
      whatsapp_number: formData.value.phone_number,
    };

    const signInData = {
      email: formData.value.email,
      password: formData.value.password,
    };

    //If authenticated
    if (isLoggedIn.value) {
      const response = (await apiMethods.registerSelfPacedLearning(
        formData.value
      )) as any;

      if (response.status === 201) {
        // Redirect to account page
        await router.replace("/dashboard/account");
        deleteReferralCode();
      }
    }

    //If not authenticated
    if (!isLoggedIn.value) {
      try {
        const response = (await authMethods.register(registrationData)) as any;

        if (response.status === 201) {
          await authMethods.login(signInData);

          await apiMethods.registerSelfPacedLearning(formData.value);

          // Redirect to account page
          await router.replace("/dashboard/account");
          deleteReferralCode();
        } else if (response.status === 400) {
          toast.error("Your account already exists. Login and try again.");
          formData.value = {
            firstName: "",
            lastName: "",
            email: "",
            phone_number: "",
            password: "",
            confirmPassword: "",
            ip: "",
            referralCode: null,
          };
          currentStep.value = 0;
          loading.value = false;
          return;
        } else {
          toast.error("Something went wrong. Please try again.");
          formData.value = {
            firstName: "",
            lastName: "",
            email: "",
            phone_number: "",
            password: "",
            confirmPassword: "",
            ip: "",
            referralCode: null,
          };
          currentStep.value = 0;
          loading.value = false;
          return;
        }
      } catch (error: any) {
        if (error.status === 400) {
          toast.error("Your account already exists. Login and try again.");
          return;
        } else {
          toast.error("Something went wrong. Please try again.");
          return;
        }
      }
    }

    toast.info(
      "You’re registered! Please complete your payment to start the course.",
      {
        timeout: 10000,
      }
    );
    formData.value = {
      firstName: "",
      lastName: "",
      email: "",
      phone_number: "",
      password: "",
      confirmPassword: "",
      ip: "",
      referralCode: null,
    };
    currentStep.value = 0;
    loading.value = false;
  }
};
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}

.step {
  width: 100%;
  top: 0;
  left: 0;
}
</style>
