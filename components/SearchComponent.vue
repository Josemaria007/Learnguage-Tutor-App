<template>
  <div class="search relative" :class="{ 'loading': isLoading, 'has-results': filteredItems.length > 0 }">
    <input
        class="border rounded px-4 py-2 w-full"
        type="text"
        placeholder="Search..."
        v-model="searchTerm"
        @input="filterItems"
        @keyup.enter="performSearch"
        @blur="showDropdown = false"
        @focus="showDropdown = true"
    />
    <button
        v-if="!isLoading"
        class="absolute -right-2 px-4 py-2 rounded"
        @click="performSearch"
    >
      <Icon icon="ic:outline-search" class="text-main w-7 h-7"/>
    </button>
    <div v-if="isLoading" class="spinner absolute px-4 py-2 -right-2">
      <Icon icon="fontisto:spinner" class="fa fa-spinner animate-spin w-6 h-6 text-main"/>
    </div>
    <ul v-if="showDropdown && filteredItems.length > 0" class="absolute w-full mt-1 bg-white border rounded shadow-lg z-10 max-h-48 overflow-y-auto">
      <li v-for="item in filteredItems" :key="item" class="px-4 py-2 hover:bg-gray-100 cursor-pointer" @click="selectItem(item)">
        {{ item }}
      </li>
    </ul>
  </div>
</template>

<script>
import {Icon} from "@iconify/vue";

export default {
  name: "SearchComponent",
  components: {Icon},
  data() {
    return {
      isLoading: false,
      searchTerm: '',
      items: ['Apple', 'Banana', 'Orange', 'Grape', 'Pineapple', 'Mango', 'Watermelon'], // Your data source
      filteredItems: [],
      showDropdown: false,
    };
  },
  methods: {
    filterItems() {
      if (this.searchTerm) {
        this.filteredItems = this.items.filter(item =>
            item.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
      } else {
        this.filteredItems = [];
      }
    },
    performSearch() {
      if (this.searchTerm) {
        this.toggleLoading();
        // Simulate an API call or search logic
        setTimeout(() => {
          this.toggleLoading();
          // Perform your search logic here using this.searchTerm
          console.log("Searching for:", this.searchTerm);
        }, 500); // Simulate a 0.5s delay
      }
    },
    toggleLoading() {
      this.isLoading = !this.isLoading;
    },
    selectItem(item) {
      this.searchTerm = item;
      this.filteredItems = [];
      this.showDropdown = false;
    },
  },
};
</script>

<style scoped>
.loading .spinner {
  display: inline-block;
}

.spinner {
  display: none;
}

.has-results input {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
</style>