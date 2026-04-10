<template>
  <div class="phone-input flex items-center">
    <!-- Custom dropdown implementation -->
    <div class="country-dropdown-container relative mr-2">
      <div
        @click="toggleDropdown"
        class="selected-country flex items-center justify-between cursor-pointer px-2 py-3"
      >
        <span class="text-main"
          >{{ selectedCountry.flag }} {{ selectedCountry.dial_code }}</span
        >
        <svg
          class="ml-2 h-4 w-4 fill-current text-gray-500"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
        >
          <path
            d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"
          />
        </svg>
      </div>

      <!-- Custom dropdown menu with search -->
      <div
        v-if="dropdownOpen"
        class="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-300 rounded shadow-lg z-50"
      >
        <!-- Search input -->
        <div class="p-2 border-b border-gray-200">
          <input
            ref="searchInputRef"
            v-model="searchQuery"
            type="text"
            placeholder="Search countries..."
            class="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-main"
            @click.stop
          />
        </div>

        <!-- Country list -->
        <div class="max-h-60 overflow-y-auto">
          <div
            v-for="country in filteredCountries"
            :key="country.code"
            @click="selectCountry(country)"
            class="country-option px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
          >
            <span class="mr-2">{{ country.flag }}</span>
            <span class="font-medium">{{ country.dial_code }}</span>
            <span class="ml-2 text-gray-600 text-sm truncate">{{
              country.name
            }}</span>
          </div>

          <!-- No results message -->
          <div
            v-if="filteredCountries.length === 0"
            class="px-4 py-3 text-gray-500 text-center"
          >
            No countries found
          </div>
        </div>
      </div>
    </div>

    <input
      ref="inputRef"
      :id="id"
      :type="type"
      :value="displayValue"
      class="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold w-full border-none outline-none bg-transparent text-main py-3"
      :placeholder="placeholder"
      autocomplete="off"
      @input="handleInput"
    />
  </div>
</template>

<script lang="ts">
import {
  ref,
  onMounted,
  defineComponent,
  watch,
  computed,
  onUnmounted,
  nextTick,
} from "vue";
import { type Country, countryList } from "~/constants/country-tel-list";
import { AsYouType, parsePhoneNumberFromString } from "libphonenumber-js";

export default defineComponent({
  name: "PhoneInputWithLocation",
  props: {
    id: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      default: "tel", // Using tel for phone inputs
    },
    modelValue: {
      type: String,
      required: true,
    },
    placeholder: {
      type: String,
      default: "Enter phone number...",
    },
    defaultCountryCode: {
      type: String,
      default: "CA", // Fallback default if geolocation fails
    },
  },
  emits: ["update:modelValue", "phone-valid"],
  setup(props, { emit }) {
    const inputRef = ref<HTMLInputElement | null>(null);
    const searchInputRef = ref<HTMLInputElement | null>(null);
    const phoneNumber = ref(""); // holds the phone number part excluding the dial code
    const dropdownOpen = ref(false);
    const searchQuery = ref("");
    const isLoading = ref(true);
    const isPhoneValid = ref(false);
    const maxPhoneNumberLength = 15;

    // Default to Canada initially, will be updated by geolocation
    const selectedCountry = ref<Country>({
      name: "Canada",
      dial_code: "+1",
      code: "CA",
      flag: "🇨🇦",
    });

    const countries = countryList;

    // Find country by country code
    const findCountryByCode = (code: string): Country | undefined => {
      // `countryList` is an array; guard in case it's a ref in the future
      const list = Array.isArray(countries) ? countries : countries.value;
      return list.find((country: Country) => country.code === code);
    };

    // Set default country based on provided code
    const setDefaultCountry = (countryCode: string) => {
      const country = findCountryByCode(countryCode);
      if (country) {
        selectedCountry.value = country;
      }
    };

    // Detect user's location using IP geolocation
    const detectUserCountry = async () => {
      try {
        isLoading.value = true;
        // Free IP geolocation API
        const response = await fetch("https://ipapi.co/json/");
        const data = await response.json();

        if (data && data.country_code) {
          const country = findCountryByCode(data.country_code);
          if (country) {
            selectedCountry.value = country;
          }
        }
      } catch (error) {
        console.error("Error detecting user country:", error);
        // Use default country from props as fallback
        setDefaultCountry(props.defaultCountryCode);
      } finally {
        isLoading.value = false;
      }
    };

    // Filtered countries based on search query
    const filteredCountries = computed(() => {
      const list = Array.isArray(countries) ? countries : countries.value;
      if (!searchQuery.value) {
        return list;
      }

      const query = searchQuery.value.toLowerCase();
      return list.filter(
        (country: Country) =>
          country.name.toLowerCase().includes(query) ||
          country.dial_code.includes(query) ||
          country.code.toLowerCase().includes(query)
      );
    });

    // Format the phone number for display
    const formatPhoneNumber = (number: string): string => {
      // Strip non-digit characters. Formatting and validation will be handled
      // with libphonenumber-js in `handleInput`.
      return number.replace(/\D/g, "");
    };

    // The value to display in the input field
    const displayValue = computed(() => {
      return phoneNumber.value;
    });

    // Toggle dropdown visibility
    const toggleDropdown = () => {
      dropdownOpen.value = !dropdownOpen.value;

      // Focus search input when dropdown opens
      if (dropdownOpen.value) {
        // Wait for DOM to update before focusing
        nextTick(() => {
          if (searchInputRef.value) {
            searchInputRef.value.focus();
          }
        });
      } else {
        // Clear search when dropdown closes
        searchQuery.value = "";
      }
    };

    // Select a country from the dropdown
    const selectCountry = (country: Country) => {
      selectedCountry.value = country;
      dropdownOpen.value = false;
      searchQuery.value = "";

      // Focus the phone input after selecting a country
      nextTick(() => {
        if (inputRef.value) {
          inputRef.value.focus();
        }
      });
    };

    // Close dropdown when clicking outside
    const closeDropdown = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const dropdownContainer = document.querySelector(
        ".country-dropdown-container"
      );
      if (dropdownContainer && !dropdownContainer.contains(target)) {
        dropdownOpen.value = false;
        searchQuery.value = "";
      }
    };

    // Initialize the component
    // Initialize the component from incoming modelValue (if any)
    const initializeFromModelValue = () => {
      if (props.modelValue) {
        const list = Array.isArray(countries) ? countries : countries.value;

        // Try to find a matching country code (dial_code like '+1')
        const matchingCountry = list.find((country: Country) =>
          (props.modelValue as string).startsWith(country.dial_code)
        );

        if (matchingCountry) {
          selectedCountry.value = matchingCountry;
          // strip out the dial code from the provided value for local display
          phoneNumber.value = (props.modelValue as string).slice(
            matchingCountry.dial_code.length
          );
        } else {
          phoneNumber.value = props.modelValue as string;
        }

        // Re-validate the initial value
        validateAndEmit(phoneNumber.value);
      }
    };

    // Validate current phone (national part) and emit model + validity
    const validateAndEmit = (displayInput: string) => {
      const digits = formatPhoneNumber(displayInput).slice(
        0,
        maxPhoneNumberLength
      );
      // Build full number with dial code
      const full = `${selectedCountry.value.dial_code}${digits}`;

      try {
        const parsed = parsePhoneNumberFromString(
          full,
          selectedCountry.value.code as any
        );
        if (parsed && parsed.isValid && parsed.isValid()) {
          isPhoneValid.value = true;
          // Emit E.164 formatted number for parent if valid
          emit("update:modelValue", parsed.format("E.164"));
          emit("phone-valid", true);
          return;
        }
      } catch (e) {
        // ignore parse errors and fallthrough to emit raw combined
      }

      isPhoneValid.value = false;
      emit("update:modelValue", full);
      emit("phone-valid", false);
    };

    onMounted(async () => {
      // First try to detect user's country
      await detectUserCountry();

      // Then initialize from model value if provided
      initializeFromModelValue();

      // Focus the input
      if (inputRef.value) {
        inputRef.value.focus();
      }

      // Add click event listener to close dropdown when clicking outside
      document.addEventListener("click", closeDropdown);
    });

    onUnmounted(() => {
      // Remove event listener when component is unmounted
      document.removeEventListener("click", closeDropdown);
    });

    // Watch for external changes to modelValue
    watch(
      () => props.modelValue,
      (newValue) => {
        if (newValue !== fullPhoneNumber.value) {
          initializeFromModelValue();
        }
      }
    );

    // Combine the selected dial code and the entered phone number
    const fullPhoneNumber = computed(() => {
      return `${selectedCountry.value.dial_code}${phoneNumber.value}`;
    });

    // Watch for changes to update the model value
    watch([phoneNumber, selectedCountry], () => {
      emit("update:modelValue", fullPhoneNumber.value);
    });

    const handleInput = (event: Event) => {
      const input = event.target as HTMLInputElement;
      // strip non-digit characters first
      const digits = formatPhoneNumber(input.value).slice(
        0,
        maxPhoneNumberLength
      );

      // Format the national number for display using AsYouType
      try {
        const formatter = new AsYouType(selectedCountry.value.code as any);
        // `input` returns the formatted national number string
        phoneNumber.value = formatter.input(digits) || digits;
      } catch (e) {
        // If AsYouType fails for some reason, just show the digits
        phoneNumber.value = digits;
      }

      // Validate and emit model value + validity
      validateAndEmit(digits);
    };

    // Re-validate when country changes
    watch(
      () => selectedCountry.value,
      () => {
        validateAndEmit(phoneNumber.value || "");
      }
    );

    return {
      inputRef,
      searchInputRef,
      phoneNumber,
      countries,
      selectedCountry,
      isPhoneValid,
      handleInput,
      displayValue,
      dropdownOpen,
      toggleDropdown,
      selectCountry,
      searchQuery,
      filteredCountries,
      isLoading,
      maxPhoneNumberLength,
    };
  },
});
</script>

<style scoped>
.country-dropdown-container {
  min-width: 115px;
  z-index: 10;
}

.country-option {
  white-space: nowrap;
}

/*
.phone-input {
    border-bottom: 2px solid #e2e8f0;
    transition: border-color 0.3s ease;
  }
*/
</style>
