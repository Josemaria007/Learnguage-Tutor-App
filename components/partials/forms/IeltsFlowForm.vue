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

            <!-- Step 3: Age -->
            <div v-if="currentStep === 2" class="space-y-4">
              <FormLabel label="Age" for-id="participantAge" is-required />
              <TextInput
                id="participantAge"
                v-model="form.participantAge"
                placeholder="Tell us your age..."
              />
              <p
                v-if="errors.participantAge"
                class="text-red-500 text-sm italic"
              >
                {{ errors.participantAge }}
              </p>
            </div>

            <div v-if="currentStep === 3" class="space-y-4">
              <FormLabel label="Email Address" for-id="email" is-required />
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

            <div v-if="currentStep === 4" class="space-y-4">
              <FormLabel label="Phone Number" for-id="phone" is-required />
              <PhoneInputWithLocation
                id="phone"
                v-model="form.phone"
                @phone-valid="onPhoneValid"
                placeholder="Type your phone number..."
              />
              <p v-if="errors.phone" class="text-red-500 text-sm italic">
                {{ errors.phone }}
              </p>
            </div>

            <div v-if="currentStep === 5" class="space-y-4">
              <FormLabel
                label="Country of Residence"
                for-id="country"
                is-required
              />
              <div class="lg:w-1/2">
                <SelectDropdown
                  id="country"
                  v-model="form.country"
                  :options="countries"
                  placeholder="Select your country"
                />
              </div>
              <p v-if="errors.country" class="text-red-500 text-sm italic">
                {{ errors.country }}
              </p>
            </div>

            <div v-if="currentStep === 6" class="space-y-4">
              <FormLabel
                label="Preferred Mode of Contact"
                for-id="preferredContact"
                is-required
              />
              <div class="lg:w-1/2">
                <SelectDropdown
                  id="preferredContact"
                  v-model="form.preferredContact"
                  :options="[
                    { label: 'Email', value: 'Email' },
                    { label: 'Phone', value: 'Phone' },
                  ]"
                  placeholder="Select your preferred contact"
                />
              </div>
              <p
                v-if="errors.preferredContact"
                class="text-red-500 text-sm italic"
              >
                {{ errors.preferredContact }}
              </p>
            </div>

            <div v-if="currentStep === 7" class="space-y-4">
              <FormLabel
                label="Registering For"
                for-id="registeringFor"
                is-required
              />
              <div class="lg:w-1/2">
                <SelectDropdown
                  id="registeringFor"
                  v-model="form.registeringFor"
                  :options="[
                    { label: 'Myself', value: 'Myself' },
                    { label: 'Someone else', value: 'Someone else' },
                  ]"
                  placeholder="Select who you are registering for"
                />
              </div>
              <p
                v-if="errors.registeringFor"
                class="text-red-500 text-sm italic"
              >
                {{ errors.registeringFor }}
              </p>
            </div>

            <div v-if="currentStep === 8" class="space-y-4">
              <FormLabel
                label="Test Preparation Type"
                for-id="testType"
                is-required
              />
              <div class="lg:w-1/2">
                <SelectDropdown
                  id="testType"
                  v-model="form.testType"
                  :options="[
                    { label: 'Academic IELTS', value: 'Academic IELTS' },
                    {
                      label: 'General Training IELTS',
                      value: 'General Training IELTS',
                    },
                  ]"
                  placeholder="Select test type"
                />
              </div>
              <p v-if="errors.testType" class="text-red-500 text-sm italic">
                {{ errors.testType }}
              </p>
            </div>

            <div v-if="currentStep === 9" class="space-y-4">
              <FormLabel
                label="Preferred Class Type"
                for-id="classType"
                is-required
              />
              <div class="lg:w-1/2">
                <SelectDropdown
                  id="classType"
                  v-model="form.classType"
                  :options="[
                    { label: 'Individual', value: 'Individual' },
                    { label: 'Group', value: 'Group' },
                  ]"
                  placeholder="Select class type"
                />
              </div>
              <p v-if="errors.classType" class="text-red-500 text-sm italic">
                {{ errors.classType }}>
              </p>
            </div>

            <div v-if="currentStep === 10" class="space-y-4">
              <FormLabel
                label="Preferred Schedule"
                for-id="preferredSchedule"
                is-required
              />
              <div class="lg:w-1/2">
                <SelectDropdown
                  id="preferredSchedule"
                  v-model="form.preferredSchedule"
                  :options="[
                    { label: 'Morning', value: 'Morning' },
                    { label: 'Afternoon', value: 'Afternoon' },
                    { label: 'Evening', value: 'Evening' },
                  ]"
                  placeholder="Select preferred schedule"
                />
              </div>
              <p
                v-if="errors.preferredSchedule"
                class="text-red-500 text-sm italic"
              >
                {{ errors.preferredSchedule }}
              </p>
            </div>

            <div v-if="currentStep === 11" class="space-y-4">
              <FormLabel
                label="Preferred Start Date"
                for-id="startDate"
                is-required
              />
              <TextInput id="startDate" type="date" v-model="form.startDate" />
              <p v-if="errors.startDate" class="text-red-500 text-sm italic">
                {{ errors.startDate }}
              </p>
            </div>

            <div v-if="currentStep === 12" class="space-y-4">
              <FormLabel
                label="Would you like a free consultation?"
                for-id="freeConsultation"
                is-required
              />
              <div class="flex items-center">
                <input
                  type="radio"
                  id="freeConsultationYes"
                  value="Yes"
                  v-model="form.freeConsultation"
                  class="mr-2"
                />
                <label for="freeConsultationYes">Yes</label>
                <input
                  type="radio"
                  id="freeConsultationNo"
                  value="No"
                  v-model="form.freeConsultation"
                  class="ml-6 mr-2"
                />
                <label for="freeConsultationNo">No</label>
              </div>
            </div>

            <div v-if="currentStep === 13" class="space-y-4">
              <FormLabel
                label="Do you require extra support?"
                for-id="extraSupport"
                is-required
              />
              <div class="lg:w-1/2">
                <SelectDropdown
                  id="extraSupport"
                  v-model="form.extraSupport"
                  :options="[
                    { label: 'Yes', value: 'Yes' },
                    { label: 'No', value: 'No' },
                    { label: 'Not sure', value: 'Not sure' },
                  ]"
                  placeholder="Select your option"
                />
              </div>
              <p v-if="errors.extraSupport" class="text-red-500 text-sm italic">
                {{ errors.extraSupport }}
              </p>
            </div>

            <div v-if="currentStep === 14" class="space-y-4">
              <FormLabel
                label="Specific Areas to Focus On"
                for-id="focusAreas"
                is-required
              />
              <div
                v-for="area in focusAreas"
                :key="area"
                class="flex items-center mb-2"
              >
                <input
                  type="checkbox"
                  :id="'focusArea' + area"
                  :value="area"
                  v-model="form.focusAreas"
                  class="mr-2"
                />
                <label :for="'focusArea' + area">{{ area }}</label>
              </div>
            </div>

            <div v-if="currentStep === 15" class="space-y-4">
              <FormLabel
                label="Payment Plan"
                for-id="paymentPlan"
                is-required
              />
              <div class="lg:w-1/2">
                <SelectDropdown
                  id="paymentPlan"
                  v-model="form.paymentPlan"
                  :options="[
                    { label: 'Per Term', value: 'Per Term' },
                    { label: 'Full Payment', value: 'Full Payment' },
                  ]"
                  placeholder="Select payment plan"
                />
              </div>
              <p v-if="errors.paymentPlan" class="text-red-500 text-sm italic">
                {{ errors.paymentPlan }}
              </p>
            </div>

            <div v-if="currentStep === 16" class="space-y-4">
              <FormLabel
                label="Discount Code (if applicable)"
                for-id="discountCode"
              />
              <TextInput
                id="discountCode"
                v-model="form.discountCode"
                placeholder="Enter discount code"
              />
            </div>

            <div v-if="currentStep === 17" class="space-y-4">
              <div class="flex items-start">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  v-model="form.agreeTerms"
                  required
                  class="mr-2 mt-1"
                />
                <label for="agreeTerms" class="text-gray-700"
                  >I agree to the terms and conditions.</label
                >
              </div>
              <div class="flex items-start mt-4">
                <input
                  type="checkbox"
                  id="confirmInformation"
                  v-model="form.confirmInformation"
                  required
                  class="mr-2 mt-1"
                />
                <label for="confirmInformation" class="text-gray-700"
                  >I confirm that the information is accurate.</label
                >
              </div>
            </div>

            <div v-if="currentStep === 18" class="space-y-4">
              <h3 class="text-xl font-bold">Create Your Account</h3>

              <!-- Display Email -->
              <div class="space-y-1">
                <FormLabel label="Email (pre-filled)" for-id="accountEmail" />
                <p
                  id="accountEmail"
                  class="text-gray-700 bg-gray-100 p-2 rounded"
                >
                  {{ form.email }}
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
    <ProgressBar :currentStep="currentStep" :totalSteps="19" />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import ProgressBar from "~/components/partials/form-type/ProgressBar.vue";
import FormLabel from "~/components/partials/form-type/FormLabel.vue";
import TextInput from "~/components/partials/form-type/TextInput.vue";
import SelectDropdown from "~/components/partials/form-type/SelectDropdown.vue";
import Loader from "~/components/partials/loader.vue";
import { useRouter } from "vue-router";
import type { AxiosResponse } from "axios";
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

let loading = ref(false);
let showPassword = ref(false);

const countries = [
  { label: "USA", value: "USA" },
  { label: "United Kingdom", value: "United Kingdom" },
  { label: "Canada", value: "Canada" },
  { label: "Nigeria", value: "Nigeria" },
  { label: "Albania", value: "Albania" },
  { label: "Afghanistan", value: "Afghanistan" },
  { label: "Algeria", value: "Algeria" },
  { label: "Andorra", value: "Andorra" },
  { label: "Angola", value: "Angola" },
  { label: "Antigua and Barbuda", value: "Antigua and Barbuda" },
  { label: "Argentina", value: "Argentina" },
  { label: "Armenia", value: "Armenia" },
  { label: "Australia", value: "Australia" },
  { label: "Austria", value: "Austria" },
  { label: "Azerbaijan", value: "Azerbaijan" },
  { label: "Bahamas", value: "Bahamas" },
  { label: "Bahrain", value: "Bahrain" },
  { label: "Bangladesh", value: "Bangladesh" },
  { label: "Barbados", value: "Barbados" },
  { label: "Belarus", value: "Belarus" },
  { label: "Belgium", value: "Belgium" },
  { label: "Belize", value: "Belize" },
  { label: "Benin", value: "Benin" },
  { label: "Bhutan", value: "Bhutan" },
  { label: "Bolivia", value: "Bolivia" },
  { label: "Bosnia and Herzegovina", value: "Bosnia and Herzegovina" },
  { label: "Botswana", value: "Botswana" },
  { label: "Brazil", value: "Brazil" },
  { label: "Brunei", value: "Brunei" },
  { label: "Bulgaria", value: "Bulgaria" },
  { label: "Burkina Faso", value: "Burkina Faso" },
  { label: "Burundi", value: "Burundi" },
  { label: "Cabo Verde", value: "Cabo Verde" },
  { label: "Cambodia", value: "Cambodia" },
  { label: "Cameroon", value: "Cameroon" },
  { label: "Central African Republic", value: "Central African Republic" },
  { label: "Chad", value: "Chad" },
  { label: "Chile", value: "Chile" },
  { label: "China", value: "China" },
  { label: "Colombia", value: "Colombia" },
  { label: "Comoros", value: "Comoros" },
  { label: "Congo (Congo-Brazzaville)", value: "Congo (Congo-Brazzaville)" },
  { label: "Costa Rica", value: "Costa Rica" },
  { label: "Croatia", value: "Croatia" },
  { label: "Cuba", value: "Cuba" },
  { label: "Cyprus", value: "Cyprus" },
  { label: "Czechia", value: "Czechia" },
  { label: "Denmark", value: "Denmark" },
  { label: "Djibouti", value: "Djibouti" },
  { label: "Dominica", value: "Dominica" },
  { label: "Dominican Republic", value: "Dominican Republic" },
  { label: "Ecuador", value: "Ecuador" },
  { label: "Egypt", value: "Egypt" },
  { label: "El Salvador", value: "El Salvador" },
  { label: "Equatorial Guinea", value: "Equatorial Guinea" },
  { label: "Eritrea", value: "Eritrea" },
  { label: "Estonia", value: "Estonia" },
  { label: "Eswatini", value: "Eswatini" },
  { label: "Ethiopia", value: "Ethiopia" },
  { label: "Fiji", value: "Fiji" },
  { label: "Finland", value: "Finland" },
  { label: "France", value: "France" },
  { label: "Gabon", value: "Gabon" },
  { label: "Gambia", value: "Gambia" },
  { label: "Georgia", value: "Georgia" },
  { label: "Germany", value: "Germany" },
  { label: "Ghana", value: "Ghana" },
  { label: "Greece", value: "Greece" },
  { label: "Grenada", value: "Grenada" },
  { label: "Guatemala", value: "Guatemala" },
  { label: "Guinea", value: "Guinea" },
  { label: "Guinea-Bissau", value: "Guinea-Bissau" },
  { label: "Guyana", value: "Guyana" },
  { label: "Haiti", value: "Haiti" },
  { label: "Honduras", value: "Honduras" },
  { label: "Hungary", value: "Hungary" },
  { label: "Iceland", value: "Iceland" },
  { label: "India", value: "India" },
  { label: "Indonesia", value: "Indonesia" },
  { label: "Iran", value: "Iran" },
  { label: "Iraq", value: "Iraq" },
  { label: "Ireland", value: "Ireland" },
  { label: "Israel", value: "Israel" },
  { label: "Italy", value: "Italy" },
  { label: "Ivory Coast", value: "Ivory Coast" },
  { label: "Jamaica", value: "Jamaica" },
  { label: "Japan", value: "Japan" },
  { label: "Jordan", value: "Jordan" },
  { label: "Kazakhstan", value: "Kazakhstan" },
  { label: "Kenya", value: "Kenya" },
  { label: "Kiribati", value: "Kiribati" },
  { label: "Kuwait", value: "Kuwait" },
  { label: "Kyrgyzstan", value: "Kyrgyzstan" },
  { label: "Laos", value: "Laos" },
  { label: "Latvia", value: "Latvia" },
  { label: "Lebanon", value: "Lebanon" },
  { label: "Lesotho", value: "Lesotho" },
  { label: "Liberia", value: "Liberia" },
  { label: "Libya", value: "Libya" },
  { label: "Liechtenstein", value: "Liechtenstein" },
  { label: "Lithuania", value: "Lithuania" },
  { label: "Luxembourg", value: "Luxembourg" },
  { label: "Madagascar", value: "Madagascar" },
  { label: "Malawi", value: "Malawi" },
  { label: "Malaysia", value: "Malaysia" },
  { label: "Maldives", value: "Maldives" },
  { label: "Mali", value: "Mali" },
  { label: "Malta", value: "Malta" },
  { label: "Mexico", value: "Mexico" },
  { label: "Moldova", value: "Moldova" },
  { label: "Monaco", value: "Monaco" },
  { label: "Mongolia", value: "Mongolia" },
  { label: "Montenegro", value: "Montenegro" },
  { label: "Morocco", value: "Morocco" },
  { label: "Mozambique", value: "Mozambique" },
  { label: "Myanmar", value: "Myanmar" },
  { label: "Namibia", value: "Namibia" },
  { label: "Nauru", value: "Nauru" },
  { label: "Nepal", value: "Nepal" },
  { label: "Netherlands", value: "Netherlands" },
  { label: "New Zealand", value: "New Zealand" },
  { label: "Nicaragua", value: "Nicaragua" },
  { label: "Niger", value: "Niger" },
  { label: "North Korea", value: "North Korea" },
  { label: "North Macedonia", value: "North Macedonia" },
  { label: "Norway", value: "Norway" },
  { label: "Oman", value: "Oman" },
  { label: "Pakistan", value: "Pakistan" },
  { label: "Palau", value: "Palau" },
  { label: "Panama", value: "Panama" },
  { label: "Papua New Guinea", value: "Papua New Guinea" },
  { label: "Paraguay", value: "Paraguay" },
  { label: "Peru", value: "Peru" },
  { label: "Philippines", value: "Philippines" },
  { label: "Poland", value: "Poland" },
  { label: "Portugal", value: "Portugal" },
  { label: "Qatar", value: "Qatar" },
  { label: "Romania", value: "Romania" },
  { label: "Russia", value: "Russia" },
  { label: "Rwanda", value: "Rwanda" },
  { label: "Saint Kitts and Nevis", value: "Saint Kitts and Nevis" },
  { label: "Saint Lucia", value: "Saint Lucia" },
  {
    label: "Saint Vincent and the Grenadines",
    value: "Saint Vincent and the Grenadines",
  },
  { label: "Samoa", value: "Samoa" },
  { label: "San Marino", value: "San Marino" },
  { label: "São Tomé and Príncipe", value: "São Tomé and Príncipe" },
  { label: "Saudi Arabia", value: "Saudi Arabia" },
  { label: "Senegal", value: "Senegal" },
  { label: "Serbia", value: "Serbia" },
  { label: "Seychelles", value: "Seychelles" },
  { label: "Sierra Leone", value: "Sierra Leone" },
  { label: "Singapore", value: "Singapore" },
  { label: "Slovakia", value: "Slovakia" },
  { label: "Slovenia", value: "Slovenia" },
  { label: "Solomon Islands", value: "Solomon Islands" },
  { label: "Somalia", value: "Somalia" },
  { label: "South Africa", value: "South Africa" },
  { label: "South Korea", value: "South Korea" },
  { label: "South Sudan", value: "South Sudan" },
  { label: "Spain", value: "Spain" },
  { label: "Sri Lanka", value: "Sri Lanka" },
  { label: "Sudan", value: "Sudan" },
  { label: "Suriname", value: "Suriname" },
  { label: "Sweden", value: "Sweden" },
  { label: "Switzerland", value: "Switzerland" },
  { label: "Syria", value: "Syria" },
  { label: "Taiwan", value: "Taiwan" },
  { label: "Tajikistan", value: "Tajikistan" },
  { label: "Tanzania", value: "Tanzania" },
  { label: "Thailand", value: "Thailand" },
  { label: "Timor-Leste", value: "Timor-Leste" },
  { label: "Togo", value: "Togo" },
  { label: "Tonga", value: "Tonga" },
  { label: "Trinidad and Tobago", value: "Trinidad and Tobago" },
  { label: "Tunisia", value: "Tunisia" },
  { label: "Turkey", value: "Turkey" },
  { label: "Turkmenistan", value: "Turkmenistan" },
  { label: "Tuvalu", value: "Tuvalu" },
  { label: "Uganda", value: "Uganda" },
  { label: "Ukraine", value: "Ukraine" },
  { label: "United Arab Emirates", value: "United Arab Emirates" },
  { label: "Uruguay", value: "Uruguay" },
  { label: "Uzbekistan", value: "Uzbekistan" },
  { label: "Vanuatu", value: "Vanuatu" },
  { label: "Vatican City", value: "Vatican City" },
  { label: "Venezuela", value: "Venezuela" },
  { label: "Vietnam", value: "Vietnam" },
  { label: "Yemen", value: "Yemen" },
  { label: "Zambia", value: "Zambia" },
  { label: "Zimbabwe", value: "Zimbabwe" },
  { label: "Rest of the World", value: "Rest of the World" },
];

const form = ref({
  firstName: authStore.first_name || "",
  lastName: authStore.last_name || "",
  email: authStore.email || "",
  phone: authStore.phone_number || "",
  country: "",
  preferredContact: "",
  registeringFor: "Myself",
  participantName: "",
  participantAge: "",
  testType: "",
  classType: "",
  preferredSchedule: "",
  startDate: "",
  freeConsultation: "",
  extraSupport: "",
  focusAreas: [],
  paymentPlan: "",
  discountCode: "",
  agreeTerms: false,
  confirmInformation: false,
  password: "",
  confirmPassword: "",
  ip: "",
  referralCode: getReferralCode(),
});

onMounted(async () => {
  form.value.ip = (await getIPAddress()) as string;
});

const errors = ref<Partial<typeof form.value>>({});
const currentStep = ref(0);

// Phone validity flag updated by PhoneInputWithLocation via `phone-valid` event
const isPhoneValid = ref(false);

const onPhoneValid = (valid: boolean) => {
  isPhoneValid.value = valid;
  if (valid) {
    errors.value.phone = "";
  }
};
const currentField = computed(() => {
  const fieldMapping = [
    "firstName",
    "lastName",
    "participantAge",
    "email",
    "phone",
    "country",
    "preferredContact",
    "registeringFor",
    "testType",
    "classType",
    "preferredSchedule",
    "startDate",
    "freeConsultation",
    "extraSupport",
    "focusAreas",
    "paymentPlan",
    "discountCode",
    "agreeTerms",
    "password",
    "confirmPassword",
  ];
  return fieldMapping[currentStep.value];
});
const isLastStep = computed(() => {
  if (isLoggedIn.value) {
    return currentStep.value === 17;
  }

  return currentStep.value === 18;
});
const focusAreas = [
  "Listening",
  "Speaking",
  "Reading",
  "Writing",
  "Test-taking strategies",
];

const validateStep = () => {
  const field = currentField.value;

  if (currentStep.value === 18) {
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

  // Skip validation for optional fields
  if (field === "discountCode") {
    errors.value[field] = "";
    return true;
  }

  if (currentStep.value == 4) {
    if (!form.value.phone || !isPhoneValid.value) {
      errors.value.phone = "Please enter a valid phone number.";
      return false;
    }
    errors.value.phone = "";
  }

  if (
    !(form.value as any)[field] ||
    (Array.isArray((form.value as any)[field]) &&
      (form.value as any)[field].length === 0)
  ) {
    (errors.value as any)[field] = "This field is required.";
    return false;
  }
  (errors.value as any)[field] = "";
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
      phone_number: form.value.phone,
      whatsapp_number: form.value.phone,
    };

    const signInData = {
      email: form.value.email,
      password: form.value.password,
    };

    //If authenticated
    if (isLoggedIn.value) {
      form.value.participantName = [
        (form.value as any).firstName,
        (form.value as any).lastName,
      ]
        .filter(Boolean) // Removes undefined, null, and empty strings
        .join(" ");

      const response = (await apiMethods.registerIELTS(form.value)) as any;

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

          form.value.participantName = [
            (form.value as any).firstName,
            (form.value as any).lastName,
          ]
            .filter(Boolean) // Removes undefined, null, and empty strings
            .join(" ");

          await apiMethods.registerIELTS(form.value);

          // Redirect to account page
          await router.replace("/dashboard/account");
          deleteReferralCode();
        } else if (response.status === 400) {
          toast.error("Your account already exists. Login and try again.");
          form.value = {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            country: "",
            preferredContact: "",
            registeringFor: "Myself",
            participantName: "",
            participantAge: "",
            testType: "",
            classType: "",
            preferredSchedule: "",
            startDate: "",
            freeConsultation: "",
            extraSupport: "",
            focusAreas: [],
            paymentPlan: "",
            discountCode: "",
            agreeTerms: false,
            confirmInformation: false,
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
            phone: "",
            country: "",
            preferredContact: "",
            registeringFor: "Myself",
            participantName: "",
            participantAge: "",
            testType: "",
            classType: "",
            preferredSchedule: "",
            startDate: "",
            freeConsultation: "",
            extraSupport: "",
            focusAreas: [],
            paymentPlan: "",
            discountCode: "",
            agreeTerms: false,
            confirmInformation: false,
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
      phone: "",
      country: "",
      preferredContact: "",
      registeringFor: "Myself",
      participantName: "",
      participantAge: "",
      testType: "",
      classType: "",
      preferredSchedule: "",
      startDate: "",
      freeConsultation: "",
      extraSupport: "",
      focusAreas: [],
      paymentPlan: "",
      discountCode: "",
      agreeTerms: false,
      confirmInformation: false,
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
</style>
