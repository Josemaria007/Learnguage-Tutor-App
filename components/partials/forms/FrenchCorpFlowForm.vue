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
            <!-- Step 0: First Name -->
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

            <!-- Step 1: Last Name -->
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

            <!-- Step 2: Email -->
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

            <!-- Step 3: Phone Number -->
            <div v-if="currentStep === 3" class="space-y-4">
              <FormLabel
                label="Your phone number?"
                for-id="phone_number"
                is-required
              />
              <PhoneInputWithLocation
                id="phone_number"
                v-model="formData.phone_number"
                placeholder="Type your phone number..."
                @phone-valid="onPhoneValid"
              />
              <p v-if="errors.phone_number" class="text-red-500 text-sm italic">
                {{ errors.phone_number }}
              </p>
            </div>

            <!-- Step 4: Preferred Mode of Contact -->
            <div v-if="currentStep === 4" class="space-y-4">
              <FormLabel
                label="Preferred Mode of Contact"
                for-id="preferredContact"
                is-required
              />
              <SelectDropdown
                id="preferredContact"
                v-model="formData.preferredContact"
                :options="[
                  { value: 'Email', label: 'Email' },
                  { value: 'WhatsApp', label: 'WhatsApp' },
                ]"
                placeholder="Select an option"
              />
              <p
                v-if="errors.preferredContact"
                class="text-red-500 text-sm italic"
              >
                {{ errors.preferredContact }}
              </p>
            </div>

            <!-- Step 5: Preferred Class Type -->
            <div v-if="currentStep === 5" class="space-y-4">
              <FormLabel
                label="Preferred Class Type"
                for-id="classType"
                is-required
              />
              <RadioButtonGroup
                v-model="formData.classType"
                :options="[
                  { label: 'Individual', value: 'Individual' },
                  { label: 'Group', value: 'Group' },
                ]"
              />
              <p v-if="errors.classType" class="text-red-500 text-sm italic">
                {{ errors.classType }}
              </p>
            </div>

            <!-- Step 6: Availability (Only if 'Individual') -->
            <div
              v-if="currentStep === 6 && formData.classType === 'Individual'"
              class="space-y-4"
            >
              <FormLabel
                label="When are you available for class? (Select 3 sessions)"
                for-id="availability"
                is-required
              />
              <div class="flex items-center mb-2">
                <!-- Example DayCalendar component that emits an array of selected slots -->
                <DayCalendar3
                  :maximum-selection="3"
                  @slot-selection-changed="handleCalendarSelectionChange"
                />
              </div>
              <p v-if="errors.availability" class="text-red-500 text-sm italic">
                {{ errors.availability }}
              </p>
            </div>

            <!-- Step 7: Account Details
                 If classType !== 'Individual', we skip Step 6, so Step 7 becomes Step 6 in practice.
                 That’s why we use this combined condition.
            -->
            <div
              v-if="
                currentStep === 7 ||
                (currentStep === 6 && formData.classType !== 'Individual')
              "
              class="space-y-4"
            >
              <h3 class="text-xl font-bold">Create Your Account</h3>

              <!-- Display Email -->
              <div class="space-y-1">
                <FormLabel label="Email (pre-filled)" for-id="accountEmail" />
                <TextInput
                  id="accountEmail"
                  type="text"
                  :model-value="formData.email"
                />
                <p v-if="errors.password" class="text-red-500 text-sm italic">
                  {{ errors.password }}
                </p>
              </div>

              <!-- Password -->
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

              <!-- Confirm Password -->
              <div class="space-y-4">
                <FormLabel
                  label="Confirm Password"
                  for-id="confirmPassword"
                  is-required
                />
                <TextInput
                  id="confirmPassword"
                  type="password"
                  v-model="formData.confirmPassword"
                  placeholder="Confirm your password..."
                />
                <p
                  v-if="errors.confirmPassword"
                  class="text-red-500 text-sm italic"
                >
                  {{ errors.confirmPassword }}
                </p>
              </div>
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
            v-if="!isLastStep"
            class="default-btn"
          >
            Next
          </button>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="loading"
            v-if="isLastStep && !loading"
            class="default-btn"
          >
            Submit
          </button>

          <!-- Submit Button with Loader -->
          <button
            type="submit"
            :disabled="true"
            v-if="isLastStep && loading"
            class="default-btn flex items-center"
          >
            <Loader />
          </button>
        </div>
      </form>
    </div>
    <!-- Updated ProgressBar: changes based on login & chosen class type -->
    <ProgressBar :currentStep="currentStep" :totalSteps="totalSteps" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import type { AxiosResponse } from "axios";

import FormLabel from "~/components/partials/form-type/FormLabel.vue";
import TextInput from "~/components/partials/form-type/TextInput.vue";
import RadioButtonGroup from "~/components/partials/form-type/RadioButtonGroup.vue";
import SelectDropdown from "~/components/partials/form-type/SelectDropdown.vue";
import ProgressBar from "~/components/partials/form-type/ProgressBar.vue";
import Loader from "~/components/partials/loader.vue";
import DayCalendar3 from "~/components/DayCalendar3.vue";

import { useAuthStore } from "~/store/account";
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

const loading = ref(false);
const showPassword = ref(false);

const formData = ref({
  firstName: authStore.first_name || "",
  lastName: authStore.last_name || "",
  email: authStore.email || "",
  phone_number: authStore.phone_number || "",
  preferredContact: "",
  classType: "",
  availability: [],
  password: "",
  confirmPassword: "",
  ip: "",
  referralCode: getReferralCode(),
});

onMounted(async () => {
  formData.value.ip = (await getIPAddress()) as string;
});

const errors = ref<{ [key: string]: string }>({});
const currentStep = ref(0);

// Phone validity flag updated by PhoneInputWithLocation via `phone-valid` event
const isPhoneValid = ref(false);

const onPhoneValid = (valid: boolean) => {
  isPhoneValid.value = valid;
  if (valid) {
    errors.value.phone_number = "";
  }
};

// Helper that returns true if we are at the last step
const isLastStep = computed(() => {
  // If logged in, we skip “Account Details” step normally
  // but if classType is “Individual,” there's a new step for availability
  if (isLoggedIn.value) {
    // “Group” => last step is 5, “Individual” => last step is 6
    return formData.value.classType === "Individual"
      ? currentStep.value === 6
      : currentStep.value === 5;
  } else {
    // Not logged in => normally last step is 6, but with “Individual” we add an extra step => 7
    return formData.value.classType === "Individual"
      ? currentStep.value === 7
      : currentStep.value === 6;
  }
});

// We'll also compute total steps for the progress bar
const totalSteps = computed(() => {
  if (isLoggedIn.value) {
    // If last step is 6 => we have steps 0..6 => 7 total
    // If last step is 5 => steps 0..5 => 6 total
    return formData.value.classType === "Individual" ? 7 : 6;
  } else {
    // If last step is 7 => steps 0..7 => 8 total
    // If last step is 6 => steps 0..6 => 7 total
    return formData.value.classType === "Individual" ? 8 : 7;
  }
});

// Validate the current step’s field(s)
const validateStep = () => {
  const validateEmail = (email: string) =>
    /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  // Because we may have changed the normal "order",
  // handle special logic for availability & password steps
  switch (currentStep.value) {
    // Steps 0..5 are straightforward: just check if the user typed something
    case 0:
      if (!formData.value.firstName.trim()) {
        errors.value.firstName = "This field is required.";
        return false;
      }
      errors.value.firstName = "";
      return true;

    case 1:
      if (!formData.value.lastName.trim()) {
        errors.value.lastName = "This field is required.";
        return false;
      }
      errors.value.lastName = "";
      return true;

    case 2:
      if (
        !formData.value.email.trim() ||
        !validateEmail(formData.value.email)
      ) {
        errors.value.email = "This field is required.";
        return false;
      }
      // Insert your own email validation if needed
      errors.value.email = "";
      return true;

    case 3:
      if (!isPhoneValid.value) {
        errors.value.phone_number = "Please enter a valid phone number.";
        return false;
      }
      errors.value.phone_number = "";
      return true;

    case 4:
      if (!formData.value.preferredContact.trim()) {
        errors.value.preferredContact = "This field is required.";
        return false;
      }
      errors.value.preferredContact = "";
      return true;

    case 5:
      if (!formData.value.classType.trim()) {
        errors.value.classType = "This field is required.";
        return false;
      }
      errors.value.classType = "";
      return true;

    // Step 6: Availability only if classType = "Individual"
    case 6:
      if (formData.value.classType === "Individual") {
        // require them to select at least 3 sessions, for example
        if (
          !formData.value.availability ||
          formData.value.availability.length < 3
        ) {
          errors.value.availability = "Please select at least 3 sessions.";
          return false;
        }
        errors.value.availability = "";
      } else {
        // If classType is not Individual, there's no “Availability” step
        // so we skip validation here
      }
      return true;

    // Step 7: Account details
    case 7:
      // If user is logged in, they normally skip this step,
      // so only validate if we’re actually seeing it
      if (!isLoggedIn.value || formData.value.classType !== "Individual") {
        // Password
        if (!formData.value.password.trim()) {
          errors.value.password = "Password is required.";
          return false;
        } else if (formData.value.password.length < 6) {
          errors.value.password =
            "Password must be at least 6 characters long.";
          return false;
        }
        errors.value.password = "";

        // Confirm password
        if (!formData.value.confirmPassword.trim()) {
          errors.value.confirmPassword = "Please confirm your password.";
          return false;
        } else if (formData.value.confirmPassword !== formData.value.password) {
          errors.value.confirmPassword = "Passwords do not match.";
          return false;
        }
        errors.value.confirmPassword = "";
      }
      return true;
  }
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

const handleCalendarSelectionChange = (eventData: any) => {
  formData.value.availability = eventData.selectedSlots;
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

    try {
      // If user is already logged in, just do the class registration
      if (isLoggedIn.value) {
        const response = (await apiMethods.registerFrenchForCorporate(
          formData.value
        )) as any;

        if (response.status === 201) {
          // Go to account
          await router.replace("/dashboard/account");
          deleteReferralCode();
        }
      } else {
        // Not logged in => must create an account first
        const response = (await authMethods.register(registrationData)) as any;

        if (response.status === 201) {
          // Immediately log them in
          await authMethods.login(signInData);

          // Then register for the class
          await apiMethods.registerFrenchForCorporate(formData.value);

          // Go to account
          await router.replace("/dashboard/account");
          deleteReferralCode();
        } else if (response.status === 400) {
          toast.error("Your account already exists. Login and try again.");
          formData.value = {
            firstName: "",
            lastName: "",
            email: "",
            phone_number: "",
            preferredContact: "",
            classType: "",
            availability: [],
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
            preferredContact: "",
            classType: "",
            availability: [],
            password: "",
            confirmPassword: "",
            ip: "",
            referralCode: null,
          };
          currentStep.value = 0;
          loading.value = false;
          return;
        }
      }

      toast.info(
        "You’re registered! Please complete your payment to start the course.",
        {
          timeout: 10000,
        }
      );
      // Reset form & step
      formData.value = {
        firstName: "",
        lastName: "",
        email: "",
        phone_number: "",
        preferredContact: "",
        classType: "",
        availability: [],
        password: "",
        confirmPassword: "",
        referralCode: "",
        ip: "",
      };
      currentStep.value = 0;
    } catch (error: any) {
      if (error.status === 400) {
        toast.error("Your account already exists. Login and try again.");
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }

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
