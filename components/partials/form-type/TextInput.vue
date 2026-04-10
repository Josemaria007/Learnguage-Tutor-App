<template>
  <input
      ref="inputRef"
      :id="id"
      :type="type"
      :value="modelValue"
      class="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold w-full border-none outline-none bg-transparent text-main py-3"
      :placeholder="placeholder"
      autocomplete="off"
      @input="handleInput"
  />
</template>

<script lang="ts">
import { ref, onMounted, defineComponent } from "vue";

export default defineComponent({
  name: "TextInput",
  props: {
    id: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      default: "text",
    },
    modelValue: {
      type: [String, Number],
      required: true,
    },
    placeholder: {
      type: String,
      default: "Type here...",
    },
  },
  setup(props, {emit}) {
    const inputRef = ref(null);

    onMounted(() => {
      if (inputRef.value) {
        inputRef.value.focus();
      }
    });

    const handleInput = (event: Event) => {
      let value: string | number = (event.target as HTMLInputElement).value;

      // If the type is 'number', convert the value to a number
      if (props.type === "number") {
        value = value ? parseFloat(value) : 0; // Use 0 as fallback if input is empty
      }

      // Emit the value based on the type (as string or number)
      emit("update:modelValue", value);
    };

    return {
      inputRef,
      handleInput,
    };
  },
});
</script>

<style>
/* Hide the spin buttons in WebKit browsers */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Hide spin buttons in Firefox */
input[type="number"] {
  -moz-appearance: textfield;
}
</style>
