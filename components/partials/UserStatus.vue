<template>
  <div>
    <h3>User Status</h3>
    <p>Authenticated: {{ authStore.isAuthenticated }}</p>
    <p>Is Tutor: {{ authStore.isTutor() }}</p>
    <p v-if="authStore.isAuthenticated">
      Welcome, {{ authStore.first_name }} {{ authStore.last_name }}!
    </p>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from "~/store/account";

const authStore = useAuthStore();
</script>