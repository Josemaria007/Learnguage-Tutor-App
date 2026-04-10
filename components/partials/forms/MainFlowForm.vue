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

    <!-- How to register help link -->
    <NuxtLink
      to="/registration/tutorial"
      class="float-right text-indigo-600 hover:underline py-4 px-6 md:px-8 md:text-base text-sm"
      aria-label="How to register"
    >
      How to register
    </NuxtLink>

    <div
      :class="`w-full px-8 sm:px-16 md:px-32 items-center flex -mb-20 h-fit pt-10 pb-28`"
    >
      <form @submit.prevent="nextStep" class="space-y-8 w-full">
        <transition name="fade" mode="out-in">
          <div :key="currentStep" class="step">
            <!-- Step 0: Number of Participants -->
            <div
              v-if="currentStepKey === 'participantsCount'"
              class="space-y-4"
            >
              <FormLabel
                label="How many participants are you registering?"
                for-id="participantsCount"
                is-required
              />
              <TextInput
                id="participantsCount"
                type="number"
                v-model="formData.participantsCount"
                placeholder="Enter number of participants"
                min="1"
              />
              <p
                v-if="errors.participantsCount"
                class="text-red-500 text-sm italic"
              >
                {{ errors.participantsCount }}
              </p>
            </div>

            <!-- Step 1: Class Type -->
            <div v-if="currentStepKey === 'classType'" class="space-y-4">
              <FormLabel label="Class Type" for-id="classType" is-required />
              <RadioButtonGroup
                v-if="!props.selectedTeacher"
                id="classType"
                v-model="formData.classType"
                :options="[
                  { value: 'Private class', label: 'Private class' },
                  { value: 'Group class', label: 'Group class' },
                ]"
              />
              <RadioButtonGroup
                v-else
                id="classType"
                v-model="formData.classType"
                :options="[{ value: 'Private class', label: 'Private class' }]"
              />
              <p v-if="errors.classType" class="text-red-500 text-sm italic">
                {{ errors.classType }}
              </p>
            </div>

            <!-- Participant Steps: One step per participant -->
            <div
              v-if="
                currentStepKey &&
                currentStepKey.startsWith('participantDetails_')
              "
              class="space-y-10"
            >
              <FormLabel
                :label="`Participant ${participantIndexSafe + 1} Details`"
                for-id=""
              />
              <div>
                <FormLabel
                  :label="
                    'First Name of Participant ' + (participantIndexSafe + 1)
                  "
                  :for-id="'firstName_' + participantIndexSafe"
                  is-required
                />
                <TextInput
                  :id="'firstName_' + participantIndexSafe"
                  v-model="currentParticipant.firstName"
                  placeholder="Enter first name"
                  type="text"
                />
                <p
                  v-if="errors['firstName_' + participantIndex]"
                  class="text-red-500 text-sm italic"
                >
                  {{ errors["firstName_" + participantIndex] }}
                </p>
              </div>
              <!-- Last Name -->
              <div>
                <FormLabel
                  :label="
                    'Last Name of Participant ' + (participantIndexSafe + 1)
                  "
                  :for-id="'lastName_' + participantIndexSafe"
                  is-required
                />
                <TextInput
                  :id="'lastName_' + participantIndexSafe"
                  v-model="currentParticipant.lastName"
                  placeholder="Enter last name"
                  type="text"
                />
                <p
                  v-if="errors['lastName_' + participantIndex]"
                  class="text-red-500 text-sm italic"
                >
                  {{ errors["lastName_" + participantIndex] }}
                </p>
              </div>
              <!-- Age -->
              <div>
                <FormLabel
                  :label="'Age of Participant ' + (participantIndexSafe + 1)"
                  :for-id="'age_' + participantIndexSafe"
                  is-required
                />
                <TextInput
                  :id="'age_' + participantIndexSafe"
                  v-model="currentParticipant.age"
                  placeholder="Enter age"
                  type="number"
                  min="1"
                />
                <p
                  v-if="errors['age_' + participantIndex]"
                  class="text-red-500 text-sm italic"
                >
                  {{ errors["age_" + participantIndex] }}
                </p>
              </div>
              <!-- Grade -->
              <div>
                <FormLabel
                  :label="'Grade of Participant ' + (participantIndexSafe + 1)"
                  :for-id="'grade_' + participantIndexSafe"
                  is-required
                />
                <div class="w-1/2">
                  <SelectDropdown
                    :id="'skillLevel_' + participantIndexSafe"
                    v-model="currentParticipant.grade"
                    :options="[
                      { value: 'Kindergarten', label: 'Kindergarten' },
                      { value: 'Grade 1', label: 'Grade 1' },
                      { value: 'Grade 2', label: 'Grade 2' },
                      { value: 'Grade 3', label: 'Grade 3' },
                      { value: 'Grade 4', label: 'Grade 4' },
                      { value: 'Grade 5', label: 'Grade 5' },
                      { value: 'Grade 6', label: 'Grade 6' },
                      { value: 'Grade 7', label: 'Grade 7' },
                      { value: 'Grade 8', label: 'Grade 8' },
                      { value: 'Grade 9', label: 'Grade 9' },
                      { value: 'Grade 10', label: 'Grade 10' },
                      { value: 'Grade 11', label: 'Grade 11' },
                      { value: 'Grade 12', label: 'Grade 12' },
                    ]"
                  />
                </div>
                <p
                  v-if="errors['grade_' + participantIndex]"
                  class="text-red-500 text-sm italic"
                >
                  {{ errors["grade_" + participantIndex] }}
                </p>
              </div>
              <!-- Skill Level -->
              <div>
                <FormLabel
                  :label="
                    'Skill Level of Participant ' + (participantIndexSafe + 1)
                  "
                  :for-id="'skillLevel_' + participantIndexSafe"
                  is-required
                />
                <RadioButtonGroup
                  :id="'skillLevel_' + participantIndexSafe"
                  v-model="currentParticipant.skillLevel"
                  :options="[
                    { value: 'Beginner', label: 'Beginner' },
                    { value: 'Intermediate', label: 'Intermediate' },
                    { value: 'Advanced', label: 'Advanced' },
                  ]"
                />
                <p
                  v-if="errors['skillLevel_' + participantIndex]"
                  class="text-red-500 text-sm italic"
                >
                  {{ errors["skillLevel_" + participantIndex] }}
                </p>
              </div>
              <!-- Characteristics -->
              <div>
                <FormLabel
                  :label="
                    'Select Characteristics of Participant ' +
                    (participantIndexSafe + 1)
                  "
                  :for-id="'characteristics_' + participantIndexSafe"
                />
                <div class="flex flex-wrap gap-4">
                  <FormSelector
                    :id="'characteristics_' + participantIndexSafe"
                    v-model="currentParticipant.characteristics"
                    :label="'Select Characteristics'"
                    :options="characteristicsOptions"
                  />
                </div>
                <p
                  v-if="errors['characteristics_' + participantIndex]"
                  class="text-red-500 text-sm italic"
                >
                  {{ errors["characteristics_" + participantIndex] }}
                </p>
              </div>
            </div>

            <!-- Step after participants: Special Learning Needs -->
            <div v-if="currentStepKey === 'specialNeeds'" class="space-y-4">
              <FormLabel
                label="Does the participant have special learning needs?"
                for-id="specialNeeds"
                is-required
              />
              <RadioButtonGroup
                id="specialNeeds"
                v-model="formData.specialNeeds"
                :options="[
                  { value: 'Yes', label: 'Yes' },
                  { value: 'No', label: 'No' },
                  { value: 'Maybe', label: 'Maybe' },
                ]"
              />
              <p v-if="errors.specialNeeds" class="text-red-500 text-sm italic">
                {{ errors.specialNeeds }}
              </p>
            </div>

            <!-- Step after participants: Expectations -->
            <div v-if="currentStepKey === 'expectations'" class="space-y-4">
              <FormLabel
                label="What are your expectations from the class?"
                for-id="expectations"
                is-required
              />
              <TextInput
                id="expectations"
                v-model="formData.expectations"
                placeholder="Enter expectations"
                type="text"
              />
              <p v-if="errors.expectations" class="text-red-500 text-sm italic">
                {{ errors.expectations }}
              </p>
            </div>

            <!-- Step after participants: Parent Details -->
            <div v-if="currentStepKey === 'parentInfo'" class="space-y-4">
              <FormLabel label="First Name" for-id="firstName" is-required />
              <TextInput
                id="firstName"
                v-model="formData.firstName"
                placeholder="Type your first name..."
              />
              <p v-if="errors.firstName" class="text-red-500 text-sm italic">
                {{ errors.firstName }}
              </p>

              <FormLabel label="Last Name" for-id="lastName" is-required />
              <TextInput
                id="lastName"
                v-model="formData.lastName"
                placeholder="Type your last name..."
              />
              <p v-if="errors.lastName" class="text-red-500 text-sm italic">
                {{ errors.lastName }}
              </p>

              <FormLabel
                label="Relationship to Participant"
                for-id="relationshipToParticipant"
                is-required
              />
              <RadioButtonGroup
                id="relationshipToParticipant"
                v-model="formData.relationshipToParticipant"
                :options="[
                  { value: 'Parent', label: 'Parent' },
                  { value: 'Guardian', label: 'Guardian' },
                ]"
              />
              <p
                v-if="errors.relationshipToParticipant"
                class="text-red-500 text-sm italic"
              >
                {{ errors.relationshipToParticipant }}
              </p>

              <FormLabel
                label="Parent Phone Number"
                for-id="guardianPhoneNumber"
                is-required
              />
              <PhoneInputWithLocation
                id="guardianPhoneNumber"
                v-model="formData.guardianPhoneNumber"
                @phone-valid="onGuardianPhoneValid"
                placeholder="Type your phone number..."
              />
              <p
                v-if="errors.guardianPhoneNumber"
                class="text-red-500 text-sm italic"
              >
                {{ errors.guardianPhoneNumber }}
              </p>
            </div>

            <!-- Availability Step (only for Private class) -->
            <div
              v-if="
                currentStepKey && currentStepKey.startsWith('availability_')
              "
              class="space-y-4"
            >
              <FormLabel
                label="When are you available for class? (Select 2 sessions)"
                for-id="availability"
                is-required
              />
              <p class="text-lg font-semibold text-gray-700">
                For {{ getParticipantFullName(availabilityParticipantIndex) }}
              </p>

              <!-- Show duplicate option only for first participant if multiple participants -->
              <div
                v-if="
                  availabilityParticipantIndex === 0 &&
                  formData.participantsCount > 1
                "
                class="p-4 bg-blue-50 border border-blue-200 rounded-lg space-y-3"
              >
                <div class="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="duplicateSchedule"
                    v-model="duplicateScheduleForAll"
                    class="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label for="duplicateSchedule" class="text-sm text-gray-700">
                    <span class="font-semibold"
                      >Use the same schedule for all participants?</span
                    >
                    <p class="text-gray-600 mt-1">
                      Check this box if all children will attend at the same
                      times. You won't need to select schedules for each child
                      individually.
                    </p>
                  </label>
                </div>
              </div>

              <!-- Show message for subsequent participants if duplicate is enabled -->
              <div
                v-if="
                  availabilityParticipantIndex > 0 && duplicateScheduleForAll
                "
                class="p-4 bg-green-50 border border-green-200 rounded-lg"
              >
                <p class="text-sm text-green-800">
                  ✓ Using the same schedule as
                  {{ getParticipantFullName(0) }}
                </p>
              </div>

              <div class="flex items-center mb-2">
                <DayCalendar3
                  :maximum-selection="2"
                  @slot-selection-changed="
                    (eventData: any) =>
                      handleCalendarSelectionChange(
                        eventData,
                        availabilityParticipantIndex
                      )
                  "
                />
              </div>
              <p
                v-if="errors['availability_' + availabilityParticipantIndex]"
                class="text-red-500 text-sm italic"
              >
                {{ errors["availability_" + availabilityParticipantIndex] }}
              </p>
            </div>

            <!-- Step after participants: Account Details -->
            <div v-if="currentStepKey === 'accountDetails'" class="space-y-4">
              <h3 class="text-xl font-bold">Create Your Account</h3>
              <!-- Display Email -->
              <div class="space-y-1">
                <FormLabel label="Email" for-id="accountEmail" />
                <TextInput
                  id="accountEmail"
                  type="email"
                  v-model="formData.email"
                  placeholder="Enter your email..."
                />
                <p v-if="errors.email" class="text-red-500 text-sm italic">
                  {{ errors.email }}
                </p>
              </div>
              <!-- Password Input -->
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
    <ProgressBar :currentStep="currentStep" :totalSteps="totalSteps" />
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, watch, onMounted } from "vue";
import FormLabel from "~/components/partials/form-type/FormLabel.vue";
import TextInput from "~/components/partials/form-type/TextInput.vue";
import RadioButtonGroup from "~/components/partials/form-type/RadioButtonGroup.vue";
import ProgressBar from "~/components/partials/form-type/ProgressBar.vue";
import SelectDropdown from "~/components/partials/form-type/SelectDropdown.vue";
import FormSelector from "~/components/partials/form-type/FormSelector.vue";
import Loader from "~/components/partials/loader.vue";
import { useRouter } from "vue-router";
import type { AxiosResponse } from "axios";
import { useAuthStore } from "~/store/account";
import { apiMethods } from "~/queries/class-registrations";
import { authMethods } from "~/queries/auth";
import { useToast } from "vue-toastification";
import PhoneInputWithLocation from "~/components/partials/form-type/PhoneInputWithLocation.vue";
import { getIPAddress } from "~/functions/ip_handler";
import type { TeacherDetail } from "~/types/teacher-details";
import { deleteReferralCode, getReferralCode } from "~/store/referral";

const toast = useToast();
const router = useRouter();
const authStore = useAuthStore();
const isLoggedIn = computed(() => authStore.isAuthenticated);

let loading = ref(false);
let showPassword = ref(false);

const props = defineProps<{
  SubjectIdentifier: string;
  selectedTeacher?: TeacherDetail;
}>();

const subjectIdentifier = ref(props.SubjectIdentifier);

interface Participant {
  firstName: string;
  lastName: string;
  age: string | number;
  skillLevel: string;
  grade: string;
  characteristics: string[];
  availability: any[];
}

interface FormData {
  subjectIdentifier: string;
  ip: string;
  participantsCount: number;
  participants: Participant[];
  classType: string;
  specialNeeds: string;
  expectations: string;
  firstName: string;
  lastName: string;
  relationshipToParticipant: string;
  guardianPhoneNumber: string;
  // Added availability for Private class
  availability: any[];
  classSchedule: {
    days: string[];
    time: string;
  };
  email: string;
  password: string;
  confirmPassword: string;
  referralCode: string | null;
}

const formData = ref<FormData>({
  subjectIdentifier: subjectIdentifier.value,
  ip: "",
  participantsCount: 1,
  participants: [
    {
      firstName: "",
      lastName: "",
      age: "",
      skillLevel: "",
      grade: "",
      characteristics: [],
      availability: [],
    },
  ],
  classType: "",
  specialNeeds: "",
  expectations: "",
  firstName: authStore.first_name || "",
  lastName: authStore.last_name || "",
  relationshipToParticipant: "",
  guardianPhoneNumber: authStore.phone_number || "",
  availability: [],
  classSchedule: {
    days: [],
    time: "",
  },
  email: authStore.email || "",
  password: "",
  confirmPassword: "",
  referralCode: getReferralCode(),
});

onMounted(async () => {
  formData.value.ip = (await getIPAddress()) as string;
});

const errors = ref<Record<string, string>>({});
const currentStep = ref<number>(0);
const duplicateScheduleForAll = ref<boolean>(false);

// Phone validity flag updated by PhoneInputWithLocation via `phone-valid` event
const isGuardianPhoneValid = ref(false);

const onGuardianPhoneValid = (valid: boolean) => {
  isGuardianPhoneValid.value = valid;
  if (valid) {
    errors.value.guardianPhoneNumber = "";
  }
};

// form steps
const steps = computed(() => [
  {
    key: "participantsCount",
    label: "Number of Participants",
    condition: () => true,
  },
  { key: "classType", label: "Class Type", condition: () => true },
  ...Array.from({ length: formData.value.participantsCount }, (_, index) => ({
    key: `participantDetails_${index}`,
    label: `Participant ${index + 1} Details`,
    condition: () => true,
  })),
  {
    key: "specialNeeds",
    label: "Special Learning Needs",
    condition: () => true,
  },
  { key: "expectations", label: "Expectations", condition: () => true },
  { key: "parentInfo", label: "Parent Details", condition: () => true },
  ...Array.from({ length: formData.value.participantsCount }, (_, index) => ({
    key: `availability_${index}`,
    label: `Availability for Participant ${index + 1}`,
    condition: () => formData.value.classType === "Private class",
  })),
  {
    key: "accountDetails",
    label: "Account Details",
    condition: () => !isLoggedIn.value,
  },
]);

const activeSteps = computed(() =>
  steps.value.filter((step) => step.condition())
);

const characteristicsOptions = [
  { value: "Curious", label: "Curious" },
  { value: "Creative", label: "Creative" },
  { value: "Sociable", label: "Sociable" },
  { value: "Independent", label: "Independent" },
  { value: "Focused", label: "Focused" },
  { value: "Playful", label: "Playful" },
  { value: "Empathetic", label: "Empathetic" },
  { value: "Active", label: "Active" },
  { value: "Analytical", label: "Analytical" },
  { value: "Adventurous", label: "Adventurous" },
  { value: "Reserved", label: "Reserved" },
  { value: "Outgoing", label: "Outgoing" },
  { value: "Organized", label: "Organized" },
];

const participantIndex = computed(() => {
  const stepKey = currentStepKey.value;
  if (stepKey && stepKey.startsWith("participantDetails_")) {
    return parseInt(stepKey.split("_")[1], 10);
  }
  return null;
});

const availabilityParticipantIndex = computed(() => {
  const stepKey = currentStepKey.value;
  if (stepKey && stepKey.startsWith("availability_")) {
    return parseInt(stepKey.split("_")[1], 10);
  }
  return 0;
});

// Safe wrappers for template type-checking (never null in template usage)
const participantIndexSafe = computed(() => {
  const idx = participantIndex.value;
  return idx !== null && !isNaN(idx) ? idx : 0;
});

const currentParticipant = computed(() => {
  // prefer the participant at the computed index, fall back to first participant
  const idx = participantIndexSafe.value;
  return formData.value.participants[idx] || formData.value.participants[0];
});

const getParticipantFullName = (index: number): string => {
  const participant = formData.value.participants[index];
  if (participant && participant.firstName && participant.lastName) {
    return `${participant.firstName} ${participant.lastName}`;
  }
  return `Participant ${index + 1}`;
};

// Watch for changes to duplicateScheduleForAll
watch(duplicateScheduleForAll, (newValue) => {
  if (newValue && formData.value.participants[0]?.availability?.length > 0) {
    // If enabling duplicate and first participant has a schedule, copy it to all
    const firstSchedule = formData.value.participants[0].availability;
    for (let i = 1; i < formData.value.participants.length; i++) {
      formData.value.participants[i].availability = [...firstSchedule];
    }
  } else if (!newValue) {
    // If disabling duplicate, clear schedules for all participants except first
    for (let i = 1; i < formData.value.participants.length; i++) {
      formData.value.participants[i].availability = [];
    }
  }
});

watch(
  () => formData.value.participantsCount,
  (newCount) => {
    while (formData.value.participants.length < newCount) {
      formData.value.participants.push({
        firstName: "",
        lastName: "",
        age: "",
        skillLevel: "",
        grade: "",
        characteristics: [],
        availability: [],
      });
    }
    while (formData.value.participants.length > newCount) {
      formData.value.participants.pop();
    }
  }
);

const validateStep = (): boolean => {
  // Clear previous errors
  Object.keys(errors.value).forEach((key) => delete errors.value[key]);

  switch (true) {
    case currentStepKey.value === "participantsCount":
      return validateField(
        "participantsCount",
        formData.value.participantsCount
      );

    case currentStepKey.value === "classType":
      return validateField("classType", formData.value.classType);

    case currentStepKey.value.startsWith("participantDetails_"):
      if (participantIndex.value !== null) {
        return validateSingleParticipant(participantIndex.value);
      }
      return false;

    case currentStepKey.value === "specialNeeds":
      return true;

    case currentStepKey.value === "expectations":
      return validateField("expectations", formData.value.expectations);

    case currentStepKey.value === "parentInfo":
      const validRelationship = validateField(
        "relationshipToParticipant",
        formData.value.relationshipToParticipant
      );
      const validPhone = validateField(
        "guardianPhoneNumber",
        formData.value.guardianPhoneNumber
      );
      return validRelationship && validPhone;

    case currentStepKey.value.startsWith("availability_"):
      if (availabilityParticipantIndex.value !== null) {
        // If duplicate is enabled and this is not the first participant,
        // automatically pass validation (schedule was copied from first participant)
        if (
          availabilityParticipantIndex.value > 0 &&
          duplicateScheduleForAll.value
        ) {
          return true;
        }
        return validateSingleParticipantAvailability(
          availabilityParticipantIndex.value
        );
      }
      return false;

    case currentStepKey.value === "accountDetails":
      return validateAccountDetails();

    default:
      return true;
  }
};

const validateField = (fieldName: string, value: unknown): boolean => {
  if (
    fieldName == "guardianPhoneNumber" &&
    (!value || !isGuardianPhoneValid.value)
  ) {
    errors.value.guardianPhoneNumber = "Please enter a valid phone number.";
    return false;
  }

  if (!value || value.toString().trim() === "") {
    errors.value[fieldName] = "This field is required.";
    return false;
  }
  return true;
};

const validateSingleParticipant = (index: number): boolean => {
  let valid = true;
  const participant = formData.value.participants[index];
  if (!participant.firstName.trim()) {
    errors.value[`firstName_${index}`] = "First name is required.";
    valid = false;
  }
  if (!participant.lastName.trim()) {
    errors.value[`lastName_${index}`] = "Last name is required.";
    valid = false;
  }
  if (
    !participant.age ||
    isNaN(Number(participant.age)) ||
    Number(participant.age) < 1
  ) {
    errors.value[`age_${index}`] = "Valid age is required.";
    valid = false;
  }
  if (!participant.grade) {
    errors.value[`grade_${index}`] = "Valid grade is required.";
    valid = false;
  }
  if (!participant.skillLevel) {
    errors.value[`skillLevel_${index}`] = "Skill level is required.";
    valid = false;
  }
  if (participant.characteristics.length === 0) {
    errors.value[`characteristics_${index}`] =
      "At least one characteristic is required.";
    valid = false;
  }
  return valid;
};

const validateSingleParticipantAvailability = (index: number): boolean => {
  const participant = formData.value.participants[index];
  if (!participant.availability || participant.availability.length < 2) {
    errors.value[`availability_${index}`] = "Select at least 2 sessions.";
    return false;
  }
  return true;
};

const validateAccountDetails = (): boolean => {
  const validateEmail = (email: string) =>
    /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  if (!formData.value.email) {
    errors.value.email = "Email is required.";
    return false;
  } else if (!validateEmail(formData.value.email)) {
    errors.value.email = "Invalid email format.";
    return false;
  }
  if (!formData.value.password) {
    errors.value.password = "Password is required.";
    return false;
  } else if (formData.value.password.length < 6) {
    errors.value.password = "Password must be at least 6 characters long.";
    return false;
  }
  if (!formData.value.confirmPassword) {
    errors.value.confirmPassword = "Please confirm your password.";
    return false;
  } else if (formData.value.confirmPassword !== formData.value.password) {
    errors.value.confirmPassword = "Passwords do not match.";
    return false;
  }
  return true;
};

const totalSteps = computed(() => activeSteps.value.length);

const isLastStep = computed(() => currentStep.value === totalSteps.value - 1);

const currentStepKey = computed(
  () => activeSteps.value[currentStep.value]?.key
);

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

const handleCalendarSelectionChange = (
  eventData: any,
  participantIdx: number
) => {
  if (formData.value.participants[participantIdx]) {
    formData.value.participants[participantIdx].availability =
      eventData.selectedSlots;

    // If this is the first participant and duplicate is enabled, copy to all others
    if (participantIdx === 0 && duplicateScheduleForAll.value) {
      for (let i = 1; i < formData.value.participants.length; i++) {
        formData.value.participants[i].availability = [
          ...eventData.selectedSlots,
        ];
      }
    }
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
      phone_number: formData.value.guardianPhoneNumber,
      whatsapp_number: formData.value.guardianPhoneNumber,
    };
    const signInData = {
      email: formData.value.email,
      password: formData.value.password,
    };
    if (isLoggedIn.value) {
      let response: AxiosResponse;

      if (props.selectedTeacher) {
        const teacherData = {
          teacher_name: props.selectedTeacher.name,
          teacher_price_per_hour: props.selectedTeacher.price,
          teacher_profile_image: props.selectedTeacher.profileURL,
          hours_selected: 2, // TODO: dummy data; will implement later
        };

        formData.value.subjectIdentifier = `${subjectIdentifier.value}-WST`; // with selected teacher

        const _registrationData = {
          ...formData.value,
          ...teacherData,
        };

        response = await apiMethods.registerOtherSubjectsWithSelectedTeacher(
          _registrationData
        );
      } else {
        response = await apiMethods.registerOtherSubjects(formData.value);
      }

      if (response.status === 201) {
        await router.replace("/dashboard/account");
        deleteReferralCode();
      }
    }

    if (!isLoggedIn.value) {
      try {
        const response = (await authMethods.register(
          registrationData
        )) as AxiosResponse;
        if (response.status === 201) {
          await authMethods.login(signInData);
          // await apiMethods.registerOtherSubjects(formData.value);

          if (props.selectedTeacher) {
            const teacherData = {
              teacher_name: props.selectedTeacher.name,
              teacher_price_per_hour: props.selectedTeacher.price,
              teacher_profile_image: props.selectedTeacher.profileURL,
              hours_selected: 2, // TODO: dummy data would implement later
            };

            formData.value.subjectIdentifier = `${subjectIdentifier.value}-WST`; // with selected teacher

            const _registrationData = {
              ...formData.value,
              ...teacherData,
            };

            await apiMethods.registerOtherSubjectsWithSelectedTeacher(
              _registrationData
            );
          } else {
            await apiMethods.registerOtherSubjects(formData.value);
          }

          await router.replace("/dashboard/account");
          deleteReferralCode();
        } else if (response.status === 400) {
          toast.error("Your account already exists. Login and try again.");
          resetForm();
          return;
        } else {
          toast.error("Something went wrong. Please try again.");
          resetForm();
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
    resetForm();
  }
};

const resetForm = () => {
  formData.value = {
    subjectIdentifier: "",
    ip: "",
    participantsCount: 1,
    participants: [
      {
        firstName: "",
        lastName: "",
        age: "",
        skillLevel: "",
        grade: "",
        characteristics: [],
        availability: [],
      },
    ],
    classType: "",
    specialNeeds: "",
    expectations: "",
    relationshipToParticipant: "",
    firstName: "",
    lastName: "",
    guardianPhoneNumber: "",
    classSchedule: {
      days: [],
      time: "",
    },
    availability: [],
    email: "",
    password: "",
    confirmPassword: "",
    referralCode: "",
  };
  errors.value = {};
  currentStep.value = 0;
  loading.value = false;
  duplicateScheduleForAll.value = false;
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

/* Ensure when the browser scrolls/focuses a step it isn't hidden under headers/controls */
.step {
  scroll-margin-top: 20rem;
}
</style>
