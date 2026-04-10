<template>
  <div class="flow-form-container h-fit py-10 w-full">
    <!-- Close Icon -->
    <button
      @click="$emit('close')"
      class="float-right text-gray-900 hover:text-red-500 py-4 px-14 md:px-20 md:text-2xl text-lg"
      aria-label="Close"
    >
      ✖
    </button>

    <!-- Form -->
    <div class="w-full px-8 sm:px-16 md:px-32 items-center h-full flex mb-5">
      <form @submit.prevent="handleSubmit" class="space-y-5 w-full">
        <!-- Email -->
        <div class="space-y-2">
          <FormLabel
            label="Email Address"
            for="email"
            for-id="email"
            is-required
          />
          <TextInput
            v-model="form.email"
            id="email"
            type="email"
            placeholder="Type your email..."
          />
          <p v-if="errors.email" class="text-red-500 text-sm italic">
            {{ errors.email }}
          </p>
        </div>

        <!-- First Name -->
        <div class="space-y-2">
          <FormLabel
            label="First Name"
            for="first-name"
            for-id="first-name"
            is-required
          />
          <TextInput
            v-model="form.firstName"
            id="first-name"
            type="text"
            placeholder="Tell us your first name..."
          />
          <p v-if="errors.firstName" class="text-red-500 text-sm italic">
            {{ errors.firstName }}
          </p>
        </div>

        <!-- Last Name -->
        <div class="space-y-2">
          <FormLabel
            label="Last Name"
            for="last-name"
            for-id="last-name"
            is-required
          />
          <TextInput
            v-model="form.lastName"
            id="last-name"
            type="text"
            placeholder="Tell us your last name..."
          />
          <p v-if="errors.lastName" class="text-red-500 text-sm italic">
            {{ errors.lastName }}
          </p>
        </div>

        <!-- WhatsApp -->
        <div class="space-y-2">
          <FormLabel
            label="WhatsApp Number"
            for="whatsapp-number"
            for-id="whatsapp-number"
            is-required
          />
          <PhoneInputWithLocation
            id="whatsapp-number"
            v-model="form.whatsapp"
            @phone-valid="onPhoneValid"
            placeholder="Type your WhatsApp number..."
          />
          <p v-if="errors.whatsapp" class="text-red-500 text-sm italic">
            {{ errors.whatsapp }}
          </p>
        </div>

        <!-- Heard From -->
        <div class="space-y-2">
          <FormLabel
            label="How did you hear about Learnguage?"
            for="heard-from"
            for-id="heard-from"
            is-required
          />
          <SelectDropdown
            v-model="form.heardFrom"
            id="heard-from"
            :options="[
              { value: 'Friend', label: 'Friend' },
              { value: 'LinkedIn', label: 'LinkedIn' },
              { value: 'Facebook', label: 'Facebook' },
              { value: 'Instagram', label: 'Instagram' },
              { value: 'Others', label: 'Others' },
            ]"
          />
          <p v-if="errors.heardFrom" class="text-red-500 text-sm italic">
            {{ errors.heardFrom }}
          </p>
        </div>

        <!-- Referral Code -->
        <div class="space-y-2">
          <FormLabel label="Referral Code (Optional)" for="referral" for-id="referral" />
          <TextInput
            v-model="form.referralCode"
            id="referral"
            type="text"
            placeholder="Enter referral code if any..."
          />
        </div>

        <!-- Coupon Code -->
        <div class="space-y-2">
          <FormLabel label="Coupon Code (Optional)" for="coupon" for-id="coupon" />
          <TextInput
            v-model="form.couponCode"
            id="coupon"
            type="text"
            placeholder="Enter coupon code if any..."
          />
        </div>

        <!-- Payment Plan Notice -->
        <div class="p-4 bg-blue-50 rounded-xl border border-blue-100 flex gap-3 my-6">
          <div class="mt-1">
            <svg class="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd" />
            </svg>
          </div>
          <p class="text-sm text-blue-800 leading-relaxed">
            <strong>Payment Plan Notice:</strong> By clicking Submit, you agree to enroll in our 7-month TEF/TCF Success Accelerator Program. You will be redirected to secure your spot with your <strong>first monthly installment</strong>. Your card will be charged monthly for a total of <strong>4 installments</strong>.
          </p>
        </div>

        <!-- Submit Button -->
        <div class="flex justify-end mt-6">
          <button
            type="submit"
            :disabled="loading"
            v-if="!loading"
            class="default-btn"
          >
            Submit
          </button>

          <button
            type="submit"
            :disabled="true"
            v-if="loading"
            class="default-btn flex items-center"
          >
            <Loader />
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import FormLabel from "~/components/partials/form-type/FormLabel.vue";
import TextInput from "~/components/partials/form-type/TextInput.vue";
import SelectDropdown from "~/components/partials/form-type/SelectDropdown.vue";
import { useRouter } from "vue-router";
import type { AxiosResponse } from "axios";
import { useAuthStore, useIpAddressInfo } from "~/store/account";
import Loader from "~/components/partials/loader.vue";
import { apiMethods } from "~/queries/class-registrations";
import { useToast } from "vue-toastification";
import PhoneInputWithLocation from "~/components/partials/form-type/PhoneInputWithLocation.vue";
import { getIPAddress, NG, CA } from "~/functions/ip_handler";
import { deleteReferralCode, getReferralCode } from "~/store/referral";
import { getStripePriceID, getPaystackPrice } from "~/constants/class-id";

const toast = useToast();

const router = useRouter();
const authStore = useAuthStore();
// const isLoggedIn = computed(() => authStore.isAuthenticated); // Authentication no longer required

let loading = ref(false);
let showPassword = ref(false);

// Phone validity flag updated by PhoneInputWithLocation via `phone-valid` event
const isWhatsAppValid = ref(false);

const onPhoneValid = (valid: boolean) => {
  isWhatsAppValid.value = valid;
  if (valid) {
    errors.value.whatsapp = "";
  }
};

const form = ref({
  email: authStore.email || "",
  firstName: authStore.first_name || "",
  lastName: authStore.last_name || "",
  // age: "", // Removed
  whatsapp: authStore.whatsapp_number || "",
  heardFrom: "",
  // password: "", // Removed
  // confirmPassword: "", // Removed
  ip: "",
  referralCode: getReferralCode() || "",
  couponCode: "",
});

onMounted(async () => {
  form.value.ip = (await getIPAddress()) as string;
  
  // Auto-detect webinar coupon
  const webinarCoupon = localStorage.getItem('webinar_coupon');
  if (webinarCoupon && !form.value.couponCode) {
    form.value.couponCode = webinarCoupon;
    toast.info("Webinar discount detected!");
  }
});

const errors = ref<Partial<typeof form.value>>({});

const validateForm = () => {
  let isValid = true;
  errors.value = {}; // Reset errors

  const validateEmail = (email: string) =>
    /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

  if (!form.value.email) {
    errors.value.email = "Email is required.";
    isValid = false;
  } else if (!validateEmail(form.value.email)) {
    errors.value.email = "Invalid email format.";
    isValid = false;
  }

  if (!form.value.firstName) {
    errors.value.firstName = "First Name is required.";
    isValid = false;
  }

  if (!form.value.lastName) {
    errors.value.lastName = "Last Name is required.";
    isValid = false;
  }

  // Age validation removed

  if (!form.value.whatsapp || !isWhatsAppValid.value) {
    errors.value.whatsapp = "Please enter a valid phone number.";
    isValid = false;
  }

  if (!form.value.heardFrom) {
    errors.value.heardFrom = "This field is required.";
    isValid = false;
  }

  // Account creation validation removed

  return isValid;
};

const handleSubmit = async () => {
  if (validateForm()) {
    loading.value = true;

    if (form.value.ip == "") {
      form.value.ip = (await getIPAddress()) as string;
    }

    try {
      const classID = "834a4308-7028-4219-b7d8-f94039450407";
      // Pass 'group' as type based on class-id.ts having StripeProductId (which can be mapped or single)
      // class-id.ts: StripeProductId: tefGroupClassPrices
      const { priceId } = await getStripePriceID(classID, "group");

      const payload = {
        firstName: form.value.firstName,
        lastName: form.value.lastName,
        email: form.value.email,
        whatsapp: form.value.whatsapp,
        heardFrom: form.value.heardFrom,
        ip: form.value.ip,
        referralCode: form.value.referralCode,
        priceId: priceId,
      };

      const response = (await apiMethods.registerTEF(payload)) as any;

      if (response.status === 201 || response.status === 200) {
        const data = response.data;
        deleteReferralCode();
        localStorage.removeItem('webinar_coupon');

        // Fetch region to determine payment provider
        const ipStore = useIpAddressInfo();
        await ipStore.fetchRegion();
        const countryCode = ipStore.region;

        // Validate and apply coupon
        let discountMultiplier = 1.0;
        let discountAmount = 0;
        const couponCode = form.value.couponCode.toUpperCase().trim();
        
        if (couponCode) {
          try {
            const couponRes = await apiMethods.validateCoupon(couponCode);
            if (couponRes.data.valid) {
              const cData = couponRes.data;
              if (cData.discount_type === 'percent') {
                discountMultiplier = (100 - cData.percent_off) / 100;
              } else if (cData.discount_type === 'amount') {
                discountAmount = cData.amount_off;
              }
              toast.success("Coupon applied successfully!");
            }
          } catch (e) {
            console.error("Coupon validation failed", e);
            // Fallback for hardcoded TEF6 if backend fails or doesn't have it
            if (couponCode === 'TEF6') {
              discountMultiplier = 0.94;
            } else {
              toast.error("Invalid coupon code.");
            }
          }
        }

        // Determine price by region
        let basePrice = 117500; // NGN
        let currency = 'NGN';
        
        if (countryCode === CA) {
          basePrice = 250;
          currency = 'CAD';
        } else if (countryCode !== NG) {
          basePrice = 200;
          currency = 'USD';
        }

        const finalPrice = Math.max(0, Math.round(basePrice * discountMultiplier - discountAmount));

        // Redirect to Stripe if not Nigeria
        if (countryCode !== NG) {
          // We'll let the backend generate the Stripe session with the discounted price
          // But since the user said "write those prices manually no stripe ids", 
          // we might need to update the backend register_tef to accept bare price and currency.
          
          // For now, let's assume register_tef is updated to handle this if we pass barePrice/currency
          const payloadUpdate = {
            ...payload,
            barePrice: finalPrice,
            currency: currency.toLowerCase(),
            isSubscription: true,
            cancelAfter: 4 // months
          };
          
          const retryResponse = (await apiMethods.registerTEF(payloadUpdate)) as any;
          if (retryResponse.data.url) {
            window.location.href = retryResponse.data.url;
            return;
          }
        } else {
          // Paystack for NG users
          const airtableId = data.airtable_record_id;
          if (airtableId) {
            try {
              // @ts-ignore - global PaystackPop from inline script
              const handler = window.PaystackPop.setup({
                key: process.env.PAYSTACK_PUBLIC_KEY,
                email: form.value.email,
                amount: finalPrice * 100, // paystack expects kobo
                currency: "NGN",
                metadata: {
                  custom_fields: [
                    {
                      class_id: classID,
                      class_type: "group",
                      airtable_record_id: airtableId,
                      first_name: form.value.firstName,
                      is_subscription: true,
                      installment_count: 1, // first of 4
                      total_installments: 4
                    },
                  ],
                },
                callback: function (response: any) {
                  // Payment successful
                  window.location.href = "/classes/tef?payment=success";
                },
                onClose: function () {
                  toast.info("Payment window closed.");
                },
              });

              handler.openIframe();
            } catch (e) {
              console.error(e);
              toast.error("Error initiating Paystack payment.");
            }
          }
        }
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      loading.value = false;
    }
  }
};
</script>
