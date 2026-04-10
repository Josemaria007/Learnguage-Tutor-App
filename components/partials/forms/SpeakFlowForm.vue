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
            <!-- Step 1: Full Name -->
            <div v-if="currentStep === 0" class="space-y-4">
              <FormLabel label="Full Name" for-id="fullName" is-required />
              <TextInput
                id="fullName"
                v-model="form.fullName"
                placeholder="Enter child's full name..."
              />
              <p v-if="errors.fullName" class="text-red-500 text-sm italic">
                {{ errors.fullName }}
              </p>
            </div>

            <!-- Step 2: Age of Child -->
            <div v-if="currentStep === 1" class="space-y-4">
              <FormLabel label="Age of Child" for-id="childAge" is-required />
              <TextInput
                id="childAge"
                type="number"
                v-model="form.childAge"
                placeholder="Enter child's age..."
              />
              <p v-if="errors.childAge" class="text-red-500 text-sm italic">
                {{ errors.childAge }}
              </p>
            </div>

            <!-- Step 3: Email of Child -->
            <div v-if="currentStep === 2" class="space-y-2">
              <FormLabel label="Email of Child" for-id="childEmail" />
              <p>Skip this step if your child doesn't have an email</p>
              <TextInput
                id="childEmail"
                type="email"
                v-model="form.childEmail"
                placeholder="Enter child's email..."
              />
              <p v-if="errors.childEmail" class="text-red-500 text-sm italic">
                {{ errors.childEmail }}
              </p>
            </div>

            <!-- Step 4: Email of Parent -->
            <div v-if="currentStep === 3" class="space-y-4">
              <FormLabel
                label="Email of Parent"
                for-id="parentEmail"
                is-required
              />
              <TextInput
                id="parentEmail"
                type="email"
                v-model="form.parentEmail"
                placeholder="Enter parent's email..."
              />
              <p v-if="errors.parentEmail" class="text-red-500 text-sm italic">
                {{ errors.parentEmail }}
              </p>
            </div>

            <!-- Step 5: WhatsApp Number -->
            <div v-if="currentStep === 4" class="space-y-4">
              <FormLabel
                label="WhatsApp Number"
                for-id="whatsapp"
                is-required
              />
              <PhoneInputWithLocation
                id="whatsapp"
                v-model="form.whatsapp"
                @phone-valid="onPhoneValid"
                placeholder="Enter WhatsApp number..."
              />
              <p v-if="errors.whatsapp" class="text-red-500 text-sm italic">
                {{ errors.whatsapp }}
              </p>
            </div>

            <!-- Step 6: Currently Enrolled -->
            <div v-if="currentStep === 5" class="space-y-4">
              <FormLabel
                label="Is your child currently enrolled with Learnguage?"
                for-id="isEnrolled"
                is-required
              />
              <div class="flex flex-col space-y-2">
                <div class="flex items-center">
                  <input
                    type="radio"
                    id="enrolledYes"
                    value="Yes"
                    v-model="form.isEnrolled"
                    class="mr-2"
                  />
                  <label for="enrolledYes" class="text-gray-700">Yes</label>
                </div>
                <div class="flex items-center">
                  <input
                    type="radio"
                    id="enrolledNo"
                    value="No"
                    v-model="form.isEnrolled"
                    class="mr-2"
                  />
                  <label for="enrolledNo" class="text-gray-700">No</label>
                </div>
              </div>
              <p v-if="errors.isEnrolled" class="text-red-500 text-sm italic">
                {{ errors.isEnrolled }}
              </p>
            </div>

            <!-- Step 7: French Immersion -->
            <div v-if="currentStep === 6" class="space-y-4">
              <FormLabel
                label="Is your child in French Immersion?"
                for-id="frenchImmersion"
                is-required
              />
              <div class="flex flex-col space-y-2">
                <div class="flex items-center">
                  <input
                    type="radio"
                    id="immersionYes"
                    value="Yes"
                    v-model="form.frenchImmersion"
                    class="mr-2"
                  />
                  <label for="immersionYes" class="text-gray-700">Yes</label>
                </div>
                <div class="flex items-center">
                  <input
                    type="radio"
                    id="immersionNo"
                    value="No"
                    v-model="form.frenchImmersion"
                    class="mr-2"
                  />
                  <label for="immersionNo" class="text-gray-700">No</label>
                </div>
              </div>
              <p
                v-if="errors.frenchImmersion"
                class="text-red-500 text-sm italic"
              >
                {{ errors.frenchImmersion }}
              </p>
            </div>

            <!-- Step 8: City of Residence -->
            <div v-if="currentStep === 7" class="space-y-4">
              <FormLabel label="City of Residence" for-id="city" is-required />
              <TextInput
                id="city"
                v-model="form.city"
                placeholder="Enter city of residence..."
                @input="capitalizeCity"
              />
              <p v-if="errors.city" class="text-red-500 text-sm italic">
                {{ errors.city }}
              </p>
            </div>

            <!-- Step 9: Country of Residence -->
            <div v-if="currentStep === 8" class="space-y-4">
              <FormLabel
                label="Country of Residence"
                for-id="country"
                is-required
              />
              <SelectDropdown
                id="country"
                class="lg:w-1/2"
                v-model="form.country"
                :options="countryList_"
                placeholder="Select country of residence"
              />
              <p v-if="errors.country" class="text-red-500 text-sm italic">
                {{ errors.country }}
              </p>
            </div>

            <!-- Step 10: Preferred Time -->
            <div v-if="currentStep === 9" class="space-y-4">
              <FormLabel
                label="What time do you prefer to have Speakflow?"
                for-id="preferredTime"
                is-required
              />
              <div class="flex flex-col space-y-2">
                <div class="flex items-center">
                  <input
                    type="radio"
                    id="morning"
                    value="Between 8 and 10am"
                    v-model="form.preferredTime"
                    class="mr-2"
                  />
                  <label for="morning" class="text-gray-700"
                    >Between 8 and 10am</label
                  >
                </div>
                <div class="flex items-center">
                  <input
                    type="radio"
                    id="afternoon"
                    value="Between 2 and 4pm"
                    v-model="form.preferredTime"
                    class="mr-2"
                  />
                  <label for="afternoon" class="text-gray-700"
                    >Between 2 and 4pm</label
                  >
                </div>
              </div>
              <p
                v-if="errors.preferredTime"
                class="text-red-500 text-sm italic"
              >
                {{ errors.preferredTime }}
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
    <ProgressBar :currentStep="currentStep" :totalSteps="10" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, defineEmits } from "vue";
import FormLabel from "~/components/partials/form-type/FormLabel.vue";
import TextInput from "~/components/partials/form-type/TextInput.vue";
import SelectDropdown from "~/components/partials/form-type/SelectDropdown.vue";
import ProgressBar from "~/components/partials/form-type/ProgressBar.vue";
// import { useRouter } from 'vue-router';
import type { AxiosResponse } from "axios";
import Loader from "~/components/partials/loader.vue";
import { useToast } from "vue-toastification";
import PhoneInputWithLocation from "~/components/partials/form-type/PhoneInputWithLocation.vue";
import { countryList } from "~/constants/country-tel-list";
import { apiMethods } from "~/queries/class-registrations";
import { deleteReferralCode, getReferralCode } from "~/store/referral";

const toast = useToast();
const emit = defineEmits(["close"]);
// const router = useRouter();
let loading = ref(false);

const countryList_ = countryList.value.map((c) => {
  return {
    value: c.name,
    label: c.flag + " " + c.name,
  };
});

const form = ref({
  fullName: "",
  childAge: "",
  childEmail: "",
  parentEmail: "",
  whatsapp: "",
  isEnrolled: "",
  frenchImmersion: "",
  city: "",
  country: "",
  preferredTime: "",
  referralCode: getReferralCode(),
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

const currentField = computed(() => Object.keys(form.value)[currentStep.value]);
const isLastStep = computed(() => currentStep.value === 9);

const capitalizeCity = () => {
  if (form.value.city && form.value.city.length > 0) {
    form.value.city =
      form.value.city.charAt(0).toUpperCase() + form.value.city.slice(1);
  }
};

const validateStep = () => {
  const keys = Object.keys(form.value);
  const currentKey = keys[currentStep.value];
  const value = (form.value as any)[currentKey];

  if (currentStep.value === 4) {
    if (!form.value.whatsapp || !isWhatsAppValid.value) {
      errors.value.whatsapp = "Please enter a valid WhatsApp number.";
      return false;
    }
    errors.value.whatsapp = "";
  }

  if ((currentKey === "childEmail" || currentKey === "parentEmail") && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value.toString())) {
      (errors.value as any)[currentKey] = "Please enter a valid email address.";
      return false;
    }
  }

  if (currentKey === "childAge" && value) {
    if (isNaN(value) || parseInt(value) <= 0) {
      (errors.value as any)[currentKey] = "Please enter a valid age.";
      return false;
    }
  }

  if (currentKey === "childEmail") {
    return true;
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

    try {
      const response = (await apiMethods.registerSpeakflow(form.value)) as any;

      if (response.status == 201) {
        emit("close"); // close the dialog
        toast.success("Registration successful! We will contact you shortly.", {
          timeout: 10000,
        });
        deleteReferralCode();
      } else {
        toast.error("Something went wrong. Please try again.");
      }

      form.value = {
        fullName: "",
        childAge: "",
        childEmail: "",
        parentEmail: "",
        whatsapp: "",
        isEnrolled: "",
        frenchImmersion: "",
        city: "",
        country: "",
        preferredTime: "",
        referralCode: "",
      };

      currentStep.value = 0;
      loading.value = false;
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      loading.value = false;
    }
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
