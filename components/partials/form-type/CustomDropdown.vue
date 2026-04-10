<template>
  <DropdownMenu>
    <DropdownMenuTrigger>{{ triggerLabel }}</DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuLabel v-if="label">{{ label }}</DropdownMenuLabel>
      <DropdownMenuSeparator v-if="showSeparator"/>
      <DropdownMenuItem
          v-for="item in items"
          :key="item.value"
          @click="$emit('select', item)"
      >
        {{ item.label }}
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

<script setup lang="ts">
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import { defineProps, defineEmits } from 'vue';

interface Item {
  value: any;
  label: string;
}

// Props
defineProps({
  triggerLabel: {
    type: String,
    default: 'Open',
  },
  items: {
    type: Array as PropType<Item[]>,
    required: true,
    default: () => [],
  },
  label: {
    type: String,
    default: '',
  },
  showSeparator: {
    type: Boolean,
    default: true,
  },
});

defineEmits(['select']);
</script>
