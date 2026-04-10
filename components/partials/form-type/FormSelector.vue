<template>
  <div class="form-selector">
    <label :for="id" class="form-label">{{ label }}</label>
    <div class="options">
      <div
          v-for="option in options"
          :key="option.value"
          :class="{'option': true, 'selected': isSelected(option.value)}"
          @click="toggleSelection(option.value)"
      >
        {{ option.label }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "FormSelector",
  props: {
    id: {
      type: String,
      required: true,
    },
    modelValue: {
      type: Array,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    options: {
      type: Array,
      required: true,
    },
  },
  computed: {
    selectedValues() {
      return this.modelValue;
    },
  },
  methods: {
    isSelected(optionValue) {
      return this.selectedValues.includes(optionValue);
    },
    toggleSelection(optionValue) {
      const index = this.selectedValues.indexOf(optionValue);
      if (index > -1) {
        this.$emit("update:modelValue", [
          ...this.selectedValues.slice(0, index),
          ...this.selectedValues.slice(index + 1),
        ]);
      } else {
        this.$emit("update:modelValue", [...this.selectedValues, optionValue]);
      }
    },
  },
};
</script>

<style scoped>
.form-selector {
  margin: 1rem 0;
}

.form-label {
  display: block;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.options {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.option {
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 5px;
  cursor: pointer;
  text-align: center;
}

.option:hover {
  background-color: var(--mainColor);
  color: white;
}

.option.selected {
  background-color: var(--secondaryColor2);
  color: white;
  font-weight: bold;
}
</style>
