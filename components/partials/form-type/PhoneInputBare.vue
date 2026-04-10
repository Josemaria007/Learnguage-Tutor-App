<!--This works without the user location-->
<template>
  <div class="phone-input flex items-center">
    <!-- Custom dropdown implementation -->
    <div class="country-dropdown-container relative mr-2">
      <div
          @click="toggleDropdown"
          class="selected-country flex items-center justify-between cursor-pointer px-2 py-3"
      >
        <span class="text-main">{{ selectedCountry.flag }} {{ selectedCountry.dial_code }}</span>
        <svg class="ml-2 h-4 w-4 fill-current text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
        </svg>
      </div>

      <!-- Custom dropdown menu with search -->
      <div v-if="dropdownOpen" class="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-300 rounded shadow-lg z-50">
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
            <span class="ml-2 text-gray-600 text-sm truncate">{{ country.name }}</span>
          </div>

          <!-- No results message -->
          <div v-if="filteredCountries.length === 0" class="px-4 py-3 text-gray-500 text-center">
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
import { ref, onMounted, defineComponent, watch, computed, onUnmounted, nextTick } from "vue";
import { type Country, countryList } from "~/constants/country-tel-list";

export default defineComponent({
  name: "PhoneInput",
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
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const inputRef = ref<HTMLInputElement | null>(null);
    const searchInputRef = ref<HTMLInputElement | null>(null);
    const phoneNumber = ref(""); // holds the phone number part excluding the dial code
    const dropdownOpen = ref(false);
    const searchQuery = ref("");

    const selectedCountry = ref<Country>({
      name: "Canada",
      dial_code: "+1",
      code: "CA",
      flag: "🇨🇦",
    });

    const countries = countryList;

    // Filtered countries based on search query
    const filteredCountries = computed(() => {
      if (!searchQuery.value) {
        return countries.value;
      }

      const query = searchQuery.value.toLowerCase();
      return countries.value.filter(country =>
          country.name.toLowerCase().includes(query) ||
          country.dial_code.includes(query) ||
          country.code.toLowerCase().includes(query)
      );
    });

    // Format the phone number for display
    const formatPhoneNumber = (number: string): string => {
      // Basic formatting - you can enhance this based on country-specific patterns
      return number.replace(/\D/g, '');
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
      const dropdownContainer = document.querySelector('.country-dropdown-container');
      if (dropdownContainer && !dropdownContainer.contains(target)) {
        dropdownOpen.value = false;
        searchQuery.value = "";
      }
    };

    // Initialize the component
    const initializeFromModelValue = () => {
      if (props.modelValue) {
        // Try to find a matching country code
        const matchingCountry = countries.value.find(country =>
            props.modelValue.startsWith(country.dial_code)
        );

        if (matchingCountry) {
          selectedCountry.value = matchingCountry;
          phoneNumber.value = props.modelValue.slice(matchingCountry.dial_code.length);
        } else {
          // If no matching country code, just use the full value
          phoneNumber.value = props.modelValue;
        }
      }
    };

    onMounted(() => {
      if (inputRef.value) {
        inputRef.value.focus();
      }
      initializeFromModelValue();

      // Add click event listener to close dropdown when clicking outside
      document.addEventListener('click', closeDropdown);
    });

    onUnmounted(() => {
      // Remove event listener when component is unmounted
      document.removeEventListener('click', closeDropdown);
    });

    // Watch for external changes to modelValue
    watch(() => props.modelValue, (newValue) => {
      if (newValue !== fullPhoneNumber.value) {
        initializeFromModelValue();
      }
    });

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
      phoneNumber.value = formatPhoneNumber(input.value);
    };

    return {
      inputRef,
      searchInputRef,
      phoneNumber,
      countries,
      selectedCountry,
      handleInput,
      displayValue,
      dropdownOpen,
      toggleDropdown,
      selectCountry,
      searchQuery,
      filteredCountries,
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