<template>
  <div
    class="bg-white rounded-xl"
    :class="
      isPage
        ? 'border border-gray-200'
        : 'w-96 max-h-[600px] border border-gray-200 shadow-lg'
    "
  >
    <!-- Header (only for dropdown) -->
    <div
      v-if="!isPage"
      class="p-4 border-b border-gray-200 flex items-center justify-between"
    >
      <h3 class="text-lg font-semibold text-gray-900">Notifications</h3>
      <span
        v-if="unreadCount > 0"
        class="px-2.5 py-0.5 bg-red-100 text-red-700 text-xs font-bold rounded-full"
      >
        {{ unreadCount }}
      </span>
    </div>

    <!-- Notifications List -->
    <div
      class="overflow-y-auto"
      :class="isPage ? 'max-h-[calc(100vh-250px)]' : 'max-h-96'"
    >
      <div v-if="filteredNotifications.length === 0" class="text-center py-12">
        <div
          class="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center mx-auto mb-4"
        >
          <Icon icon="mdi:bell-outline" class="w-8 h-8 text-amber-600" />
        </div>
        <h3 class="text-lg font-semibold text-gray-900 mb-1">
          No notifications
        </h3>
        <p class="text-gray-500">You're all caught up!</p>
      </div>

      <div v-else class="divide-y divide-gray-100">
        <div
          v-for="notification in filteredNotifications"
          :key="notification.id"
          @click="markAsRead(notification)"
          :class="[
            'p-4 cursor-pointer transition-all hover:bg-gray-50',
            !notification.read ? 'bg-blue-50/50' : '',
          ]"
        >
          <div class="flex items-start gap-3">
            <!-- Icon -->
            <div
              :class="[
                'flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center',
                getNotificationStyle(notification.type).bgColor,
              ]"
            >
              <Icon
                :icon="getNotificationStyle(notification.type).icon"
                class="w-5 h-5"
                :class="getNotificationStyle(notification.type).iconColor"
              />
            </div>

            <!-- Content -->
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2 mb-1">
                <p class="text-sm font-semibold text-gray-900">
                  {{ notification.title }}
                </p>
                <span
                  v-if="!notification.read"
                  class="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-1"
                ></span>
              </div>
              <p class="text-sm text-gray-600 mb-2">
                {{ notification.message }}
              </p>
              <div class="flex items-center gap-2 text-xs text-gray-500">
                <Icon icon="mdi:clock-outline" class="w-3.5 h-3.5" />
                <span>{{ notification.time }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer (only for dropdown) -->
    <div
      v-if="!isPage && notifications.length > 0"
      class="p-3 bg-gray-50 border-t border-gray-200 rounded-b-xl"
    >
      <NuxtLink
        to="/dashboard/tutor/notifications"
        class="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center justify-center gap-1 transition-colors"
      >
        View all notifications
        <Icon icon="mdi:arrow-right" class="w-4 h-4" />
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { Icon } from "@iconify/vue";

const props = defineProps({
  isPage: {
    type: Boolean,
    default: false,
  },
  activeFilter: {
    type: String,
    default: "all",
  },
});

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  type: "booking" | "payment" | "cancellation" | "message" | "reminder";
  read: boolean;
}

const notifications = ref<Notification[]>([
  {
    id: 1,
    title: "New Booking Request",
    message: "John Doe has requested a lesson for tomorrow at 3:00 PM.",
    time: "10 minutes ago",
    type: "booking",
    read: false,
  },
  {
    id: 2,
    title: "Payment Received",
    message: "You received a payment of $50.00 from Jane Smith.",
    time: "1 hour ago",
    type: "payment",
    read: false,
  },
  {
    id: 3,
    title: "Lesson Cancelled",
    message:
      "Your lesson with Peter Jones scheduled for today has been cancelled.",
    time: "3 hours ago",
    type: "cancellation",
    read: true,
  },
  {
    id: 4,
    title: "New Message",
    message: "Emma Wilson sent you a message about the upcoming lesson.",
    time: "5 hours ago",
    type: "message",
    read: false,
  },
  {
    id: 5,
    title: "Upcoming Lesson Reminder",
    message: "You have a lesson with Michael Brown starting in 30 minutes.",
    time: "1 day ago",
    type: "reminder",
    read: true,
  },
  {
    id: 6,
    title: "Payment Processed",
    message: "Payment of $75.00 has been processed to your account.",
    time: "2 days ago",
    type: "payment",
    read: true,
  },
]);

const unreadCount = computed(() => {
  return notifications.value.filter((n) => !n.read).length;
});

const filteredNotifications = computed(() => {
  if (props.activeFilter === "all") {
    return notifications.value;
  } else if (props.activeFilter === "unread") {
    return notifications.value.filter((n) => !n.read);
  } else if (props.activeFilter === "bookings") {
    return notifications.value.filter(
      (n) => n.type === "booking" || n.type === "cancellation"
    );
  } else if (props.activeFilter === "payments") {
    return notifications.value.filter((n) => n.type === "payment");
  } else if (props.activeFilter === "messages") {
    return notifications.value.filter((n) => n.type === "message");
  }
  return notifications.value;
});

const getNotificationStyle = (type: string) => {
  const styles = {
    booking: {
      icon: "mdi:calendar-check",
      bgColor: "bg-gradient-to-br from-blue-100 to-indigo-100",
      iconColor: "text-blue-600",
    },
    payment: {
      icon: "mdi:cash-multiple",
      bgColor: "bg-gradient-to-br from-green-100 to-emerald-100",
      iconColor: "text-green-600",
    },
    cancellation: {
      icon: "mdi:calendar-remove",
      bgColor: "bg-gradient-to-br from-red-100 to-rose-100",
      iconColor: "text-red-600",
    },
    message: {
      icon: "mdi:message-text",
      bgColor: "bg-gradient-to-br from-purple-100 to-indigo-100",
      iconColor: "text-purple-600",
    },
    reminder: {
      icon: "mdi:bell-ring",
      bgColor: "bg-gradient-to-br from-amber-100 to-orange-100",
      iconColor: "text-amber-600",
    },
  };
  return styles[type as keyof typeof styles] || styles.booking;
};

const markAsRead = (notification: Notification) => {
  notification.read = true;
  // TODO: Make API call to mark notification as read
};
</script>
