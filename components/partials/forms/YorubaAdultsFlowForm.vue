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
      <form @submit.prevent="handleSubmit" class="space-y-8 w-full">
        <transition name="fade" mode="out-in">
          <div :key="currentStep" class="step">
            <!-- Step 1: First Name -->
            <div v-if="currentStep === 0" class="space-y-4">
              <FormLabel label="First Name" for-id="firstName" is-required />
              <TextInput
                id="firstName"
                v-model="form.firstName"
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
                v-model="form.lastName"
                placeholder="Type your last name..."
              />
              <p v-if="errors.lastName" class="text-red-500 text-sm italic">
                {{ errors.lastName }}
              </p>
            </div>

            <!-- Step 3: Email -->
            <div v-if="currentStep === 2" class="space-y-4">
              <FormLabel label="Email" for-id="email" is-required />
              <TextInput
                id="email"
                type="email"
                v-model="form.email"
                placeholder="Type your email..."
              />
              <p v-if="errors.email" class="text-red-500 text-sm italic">
                {{ errors.email }}
              </p>
            </div>

            <!-- Step 4: WhatsApp Number -->
            <div v-if="currentStep === 3" class="space-y-4">
              <FormLabel
                label="WhatsApp Number"
                for-id="whatsapp"
                is-required
              />
              <PhoneInputWithLocation
                id="whatsapp"
                v-model="form.whatsapp"
                @phone-valid="onPhoneValid"
                placeholder="Type your WhatsApp number..."
              />
              <p v-if="errors.whatsapp" class="text-red-500 text-sm italic">
                {{ errors.whatsapp }}
              </p>
            </div>

            <!-- Step 5: Proficiency -->
            <div v-if="currentStep === 4" class="space-y-4">
              <FormLabel
                label="Current Level of Proficiency"
                for-id="proficiency"
                is-required
              />
              <div class="lg:w-1/2">
                <SelectDropdown
                  id="proficiency"
                  v-model="form.proficiency"
                  :options="[
                    { value: 'A1', label: 'A1' },
                    { value: 'A2', label: 'A2' },
                    { value: 'B1', label: 'B1' },
                    { value: 'B2', label: 'B2' },
                  ]"
                  placeholder="Select your proficiency level"
                />
              </div>
              <p v-if="errors.proficiency" class="text-red-500 text-sm italic">
                {{ errors.proficiency }}
              </p>
            </div>

            <!-- Step 6: Start Date -->
            <div v-if="currentStep === 5" class="space-y-4">
              <FormLabel
                label="Start Date for Class"
                for-id="startDate"
                is-required
              />
              <div class="w-1/2">
                <TextInput
                  id="startDate"
                  type="date"
                  v-model="form.startDate"
                />
              </div>
              <p v-if="errors.startDate" class="text-red-500 text-sm italic">
                {{ errors.startDate }}
              </p>
            </div>

            <!-- Step 7: Availability -->
            <div v-if="currentStep === 6" class="space-y-4">
              <FormLabel
                label="When are you available for class? (Select 3 sessions)"
                for-id="availability"
                is-required
              />
              <div class="flex items-center mb-2">
                <DayCalendar3
                  :maximum-selection="3"
                  @slot-selection-changed="handleCalendarSelectionChange"
                />
              </div>
              <p v-if="errors.availability" class="text-red-500 text-sm italic">
                {{ errors.availability }}
              </p>
            </div>

            <!-- Step 8: Goals -->
            <div v-if="currentStep === 7" class="space-y-4">
              <FormLabel
                label="Expectations and Goals"
                for-id="goal"
                is-required
              />
              <TextInput
                id="expectations"
                v-model="form.goal"
                placeholder="Enter expectations"
                type="text"
              />
              <p v-if="errors.goal" class="text-red-500 text-sm italic">
                {{ errors.goal }}
              </p>
            </div>

            <!-- Step 9: Heard From -->
            <div v-if="currentStep === 8" class="space-y-4">
              <FormLabel
                label="How did you hear about us?"
                for-id="heardFrom"
                is-required
              />
              <div
                v-for="option in options"
                :key="option"
                class="flex items-center mb-2"
              >
                <input
                  type="checkbox"
                  :value="option"
                  v-model="form.heardFrom"
                  class="mr-2"
                />
                <span class="text-gray-700">{{ option }}</span>
              </div>
              <p v-if="errors.heardFrom" class="text-red-500 text-sm italic">
                {{ errors.heardFrom }}
              </p>
            </div>

            <!-- Step 10: Account Details -->
            <div v-if="currentStep === 9" class="space-y-4">
              <h3 class="text-xl font-bold">Create Your Account</h3>

              <!-- Display Email -->
              <div class="space-y-1">
                <FormLabel label="Email (pre-filled)" for-id="accountEmail" />
                <TextInput
                  id="accountEmail"
                  type="text"
                  :model-value="form.email"
                />
                <p v-if="errors.password" class="text-red-500 text-sm italic">
                  {{ errors.password }}
                </p>
              </div>

              <!-- Password Input -->
              <div class="space-y-4">
                <FormLabel label="Password" for-id="password" is-required />
                <div class="relative">
                  <TextInput
                    id="password"
                    :type="showPassword ? 'text' : 'password'"
                    v-model="form.password"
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

              <!-- Confirm Password Input -->
              <div class="space-y-4">
                <FormLabel
                  label="Confirm Password"
                  for-id="confirmPassword"
                  is-required
                />
                <TextInput
                  id="confirmPassword"
                  type="password"
                  v-model="form.confirmPassword"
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
    <!-- Add Progress Bar -->
    <ProgressBar
      :currentStep="currentStep"
      :totalSteps="!isLoggedIn ? 10 : 9"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import FormLabel from "~/components/partials/form-type/FormLabel.vue";
import TextInput from "~/components/partials/form-type/TextInput.vue";
import SelectDropdown from "~/components/partials/form-type/SelectDropdown.vue";
import ProgressBar from "~/components/partials/form-type/ProgressBar.vue";
import { useRouter } from "vue-router";
import type { AxiosResponse } from "axios";
import { useAuthStore } from "~/store/account";
import Loader from "~/components/partials/loader.vue";
import { apiMethods } from "~/queries/class-registrations";
import { authMethods } from "~/queries/auth";
import { useToast } from "vue-toastification";
import DayCalendar3 from "~/components/DayCalendar3.vue";
import PhoneInputWithLocation from "~/components/partials/form-type/PhoneInputWithLocation.vue";
import { getIPAddress } from "~/functions/ip_handler";
import { deleteReferralCode, getReferralCode } from "~/store/referral";

const toast = useToast();
const router = useRouter();
const authStore = useAuthStore();
const isLoggedIn = computed(() => authStore.isAuthenticated);

let loading = ref(false);
let showPassword = ref(false);

type FormValue = {
  firstName: string;
  lastName: string;
  email: string;
  whatsapp: string;
  proficiency: string;
  startDate: string;
  availability: string[];
  goal: string;
  heardFrom: string[];
  password: string;
  confirmPassword: string;
  ip: string;
  referralCode: string | null;
};

const form = ref<FormValue>({
  firstName: authStore.first_name || "",
  lastName: authStore.last_name || "",
  email: authStore.email || "",
  whatsapp: authStore.whatsapp_number || "",
  proficiency: "",
  startDate: "",
  availability: [],
  goal: "",
  heardFrom: [],
  password: "",
  confirmPassword: "",
  ip: "",
  referralCode: getReferralCode() || null,
});

onMounted(async () => {
  form.value.ip = (await getIPAddress()) as string;
});

const errors = ref<Partial<typeof form.value>>({});
const currentStep = ref(0);

// Phone validity flag updated by PhoneInputWithLocation via `phone-valid` event
const isWhatsAppValid = ref(false);

const onPhoneValid = (valid: boolean) => {
  isWhatsAppValid.value = valid;
  if (valid) {
    errors.value.whatsapp = "";
  }
};
const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const options = [
  "Instagram",
  "LinkedIn",
  "Referral",
  "Sponsored ads",
  "Facebook",
  "Other",
];

const currentField = computed(() => Object.keys(form.value)[currentStep.value]);
const isLastStep = computed(() => {
  if (isLoggedIn.value) {
    return currentStep.value === 8;
  }

  return currentStep.value === 9;
});

const handleCalendarSelectionChange = (eventData: {
  key: string;
  selected: boolean;
  selectedSlots: string[];
}) => {
  form.value.availability = eventData.selectedSlots;
};

const validateStep = () => {
  const keys = Object.keys(form.value);
  const currentKey = keys[currentStep.value];
  const value = (form.value as any)[currentKey];

  const validateEmail = (email: string) =>
    /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

  if (currentStep.value === 9) {
    if (!form.value.email) {
      errors.value.email = "Email is required.";
      return false;
    }

    if (!form.value.password) {
      errors.value.password = "Password is required.";
      return false;
    } else if (form.value.password.length < 6) {
      errors.value.password = "Password must be at least 6 characters long.";
      return false;
    } else {
      errors.value.password = "";
    }

    if (!form.value.confirmPassword) {
      errors.value.confirmPassword = "Please confirm your password.";
      return false;
    } else if (form.value.confirmPassword !== form.value.password) {
      errors.value.confirmPassword = "Passwords do not match.";
      return false;
    } else {
      errors.value.confirmPassword = "";
    }
  }

  if (currentStep.value == 2 && !validateEmail(value)) {
    errors.value.email = "Email is required.";
    return false;
  }

  if (currentStep.value == 3) {
    if (!form.value.whatsapp || !isWhatsAppValid.value) {
      errors.value.whatsapp = "Please enter a valid phone number.";
      return false;
    }
    errors.value.whatsapp = "";
  }

  if (!value || !value.toString().trim()) {
    (errors.value as any)[currentKey] = "This field is required.";
    return false;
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

    if (form.value.ip == "") {
      form.value.ip = (await getIPAddress()) as string;
    }

    const registrationData = {
      first_name: form.value.firstName,
      last_name: form.value.lastName,
      email: form.value.email,
      password: form.value.password,
      phone_number: form.value.whatsapp,
      whatsapp_number: form.value.whatsapp,
    };

    const signInData = {
      email: form.value.email,
      password: form.value.password,
    };

    //If authenticated
    if (isLoggedIn.value) {
      const response = (await apiMethods.registerYorubaForAdults(
        form.value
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

          await apiMethods.registerYorubaForAdults(form.value);

          // Redirect to account page
          await router.replace("/dashboard/account");
          deleteReferralCode();
        } else if (response.status === 400) {
          toast.error("Your account already exists. Login and try again.");
          form.value = {
            firstName: "",
            lastName: "",
            email: "",
            whatsapp: "",
            proficiency: "",
            startDate: "",
            availability: [],
            goal: "",
            heardFrom: [],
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
          form.value = {
            firstName: "",
            lastName: "",
            email: "",
            whatsapp: "",
            proficiency: "",
            startDate: "",
            availability: [],
            goal: "",
            heardFrom: [],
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
    form.value = {
      firstName: "",
      lastName: "",
      email: "",
      whatsapp: "",
      proficiency: "",
      startDate: "",
      availability: [],
      goal: "",
      heardFrom: [],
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
