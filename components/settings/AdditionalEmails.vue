<template>
  <div class="mt-8">
    <h4 class="text-md font-medium mb-2">Additional Email Recipients</h4>
    <p class="text-gray-500 text-sm mb-4">
      Add additional email addresses to receive notifications
    </p>

    <div class="space-y-4">
      <div class="flex gap-2">
        <input
          v-model="newEmail"
          type="email"
          placeholder="Enter email address"
          class="flex-1 form-control rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          @keydown.enter.prevent="addEmail"
        />
        <Button
          variant="outline"
          @click="addEmail"
          :disabled="isAdding || !isValidEmail"
        >
          <Loader v-if="isAdding" class="mr-2 h-4 w-4 animate-spin" />
          Add
        </Button>
      </div>

      <div v-if="isLoading" class="flex justify-center py-4">
        <Loader class="h-6 w-6 animate-spin text-gray-400" />
      </div>

      <div v-else-if="emails.length > 0" class="space-y-2">
        <div
          v-for="email in emails"
          :key="email.id"
          class="flex items-center justify-between bg-gray-50 p-3 rounded-md border border-gray-200"
        >
          <span class="text-sm text-gray-700">{{ email.email }}</span>
          <button
            @click="deleteEmail(email.id)"
            class="text-red-500 hover:text-red-700 transition-colors"
            :disabled="deletingIds.includes(email.id)"
          >
            <Icon
              v-if="!deletingIds.includes(email.id)"
              icon="mdi:trash-can-outline"
              class="w-5 h-5"
            />
            <Loader v-else class="w-5 h-5 animate-spin" />
          </button>
        </div>
      </div>
      
      <p v-else class="text-sm text-gray-400 italic">No additional emails added.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { apiRequest } from "~/helpers/api-client";
import { useToast } from "vue-toastification";
import { Icon } from "@iconify/vue";
import { Loader } from "lucide-vue-next";
import { Button } from "~/components/ui/button";

interface AdditionalEmail {
  id: string;
  email: string;
  created_at: string;
}

const emails = ref<AdditionalEmail[]>([]);
const newEmail = ref("");
const isLoading = ref(false);
const isAdding = ref(false);
const deletingIds = ref<string[]>([]);
const toast = useToast();

const isValidEmail = computed(() => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(newEmail.value);
});

const fetchEmails = async () => {
  isLoading.value = true;
  try {
    const response = await apiRequest.get("/additional-emails/");
    emails.value = response.data;
  } catch (error) {
    console.error("Error fetching emails:", error);
    // toast.error("Failed to load additional emails");
  } finally {
    isLoading.value = false;
  }
};

const addEmail = async () => {
  if (!isValidEmail.value) return;
  
  isAdding.value = true;
  try {
    const response = await apiRequest.post("/additional-emails/", {
      email: newEmail.value,
    });
    emails.value.push(response.data);
    newEmail.value = "";
    toast.success("Email added successfully");
  } catch (error: any) {
    console.error("Error adding email:", error);
    const msg = error.response?.data?.error || "Failed to add email";
    toast.error(msg);
  } finally {
    isAdding.value = false;
  }
};

const deleteEmail = async (id: string) => {
  deletingIds.value.push(id);
  try {
    await apiRequest.delete("/additional-emails/", { data: { id } });
    emails.value = emails.value.filter((e) => e.id !== id);
    toast.success("Email removed successfully");
  } catch (error) {
    console.error("Error deleting email:", error);
    toast.error("Failed to remove email");
  } finally {
    deletingIds.value = deletingIds.value.filter((did) => did !== id);
  }
};

onMounted(() => {
  fetchEmails();
});
</script>
