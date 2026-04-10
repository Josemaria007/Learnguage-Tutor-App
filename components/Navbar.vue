<template>
  <div class="edu-navbar-area navbar-area">
    <div class="edumim-responsive-nav">
      <div class="container">
        <div class="edumim-responsive-menu flex justify-between">
          <div class="logo">
            <NuxtLink class="" to="/"
              ><img
                src="assets/img/logo/logo-light-sm.png"
                alt="logo"
                :class="['w-[76px] h-[76px]', menuOpen ? 'hidden' : 'block']"
            /></NuxtLink>
          </div>
          <button class="hamburger-menu p-2" @click="toggleMenu">
            <Icon icon="mdi:menu" class="w-8 h-8 text-gray-800" />
          </button>
        </div>
      </div>
    </div>

    <!--    mobile menu-->
    <div
      v-if="menuOpen"
      class="mobile-menu bg-white shadow-lg fixed inset-0 z-50 overflow-y-auto"
    >
      <div class="container p-4">
        <button class="float-right close-menu mt-3 mr-4" @click="toggleMenu">
          <Icon icon="mdi:close" class="w-8 h-8 text-gray-800" />
        </button>

        <div class="logo ml-2 -mt-1">
          <NuxtLink to="/">
            <img
              src="assets/img/logo/logo-light-sm.png"
              alt="logo"
              class="w-[76px] h-[76px]"
            />
          </NuxtLink>
        </div>

        <ul class="menu-list -ml-6 mt-4">
          <li class="nav-item mb-4">
            <NuxtLink
              to="/"
              class="nav-link text-lg font-semibold hover:text-main"
              @click="toggleMenu"
              >Home</NuxtLink
            >
          </li>
          <li class="nav-item group relative mb-4">
            <div
              class="nav-link text-lg font-semibold hover:text-main"
              @click="toggleDropdown"
            >
              Our Services
              <Icon
                icon="mdi:chevron-down"
                class="w-5 h-5 inline-block ml-2 text-gray-800"
              />
            </div>
            <ul v-if="dropdownOpen" class="mt-2 pl-4">
              <a
                href="/speakflow"
                class="!no-underline text-semibold block py-2 hover:bg-gray-200 rounded-md"
                @click="toggleMenu"
              >
                🎯✨ SpeakFlow
              </a>
              <li class="nav-section mb-4">
                <span class="font-bold text-gray-700 text-base mb-2 block"
                  >Languages</span
                >
                <ul>
                  <li>
                    <a
                      href="/classes/french"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="fxemoji:franceflag"
                        class="w-6 h-6 inline-block mr-2 text-blue-500"
                      />
                      French for adults
                    </a>
                  </li>
                  <li>
                    <a
                      href="/classes/french-kids"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="arcticons:ma-french-bank"
                        class="w-6 h-6 inline-block mr-2 text-blue-500"
                      />
                      French for kids
                    </a>
                  </li>
                  <li>
                    <a
                      href="/classes/english"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="mdi:alphabetical"
                        class="w-6 h-6 inline-block mr-2 text-green-500"
                      />
                      English Language
                    </a>
                  </li>
                  <li>
                    <a
                      href="/classes/yoruba"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="akar-icons:language"
                        class="w-6 h-6 inline-block mr-2 text-yellow-500"
                      />
                      Yorùbá
                    </a>
                  </li>
                  <li>
                    <a
                      href="/classes/igbo"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="iconoir:african-tree"
                        class="w-6 h-6 inline-block mr-2 text-yellow-500"
                      />
                      Igbo
                    </a>
                  </li>
                  <li>
                    <a
                      href="/classes/spanish"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="fxemoji:spanishflag"
                        class="w-6 h-6 inline-block mr-2 text-red-500"
                      />
                      Spanish
                    </a>
                  </li>
                </ul>
              </li>
              <li class="nav-section mb-4">
                <span class="font-bold text-gray-700 text-base mb-2 block"
                  >Skill Development</span
                >
                <ul>
                  <li>
                    <a
                      href="/classes/self-paced-learning"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="mdi:timer-outline"
                        class="w-6 h-6 inline-block mr-2 text-purple-500"
                      />
                      Self-paced learning
                    </a>
                  </li>
                  <li>
                    <a
                      href="/classes/literacy"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="mdi:book-outline"
                        class="w-6 h-6 inline-block mr-2 text-orange-500"
                      />
                      Literacy
                    </a>
                  </li>
                  <li>
                    <a
                      href="/classes/mathematics"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="mdi:calculator"
                        class="w-6 h-6 inline-block mr-2 text-blue-500"
                      />
                      Mathematics
                    </a>
                  </li>
                </ul>
              </li>
              <li class="nav-section">
                <span class="font-bold text-gray-700 text-base mb-2 block"
                  >Certifications</span
                >
                <ul>
                  <li>
                    <a
                      href="/classes/tef"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="mdi:certificate"
                        class="w-6 h-6 inline-block mr-2 text-green-500"
                      />
                      TEF/TCF class
                    </a>
                  </li>
                  <li>
                    <a
                      href="/classes/ielts"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="mdi:certificate"
                        class="w-6 h-6 inline-block mr-2 text-green-500"
                      />
                      IELTS class
                    </a>
                  </li>
                  <li>
                    <a
                      href="/classes/french-for-corporates"
                      class="!no-underline text-black block py-2 px-4 hover:bg-gray-200 rounded-md"
                      @click="toggleMenu"
                    >
                      <Icon
                        icon="mdi:briefcase-outline"
                        class="w-6 h-6 inline-block mr-2 text-teal-500"
                      />
                      French for corporates
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li class="nav-item mb-4">
            <!-- <NuxtLink
              to="/events"
              class="nav-link text-lg font-semibold hover:text-main"
              @click="toggleMenu"
              >Events
            </NuxtLink> -->
            <a
              href="https://selar.com/m/TosinShokunbi"
              target="_blank"
              class="nav-link text-lg font-semibold hover:text-main"
              @click="toggleMenu"
              >Shop Ebooks</a
            >
          </li>
          <li class="nav-item mb-4">
            <NuxtLink
              to="/about"
              class="nav-link text-lg font-semibold hover:text-main"
              @click="toggleMenu"
              >About
            </NuxtLink>
          </li>
          <li class="nav-item mb-4">
            <NuxtLink
              to="/contact"
              class="nav-link text-lg font-semibold hover:text-main"
              @click="toggleMenu"
              >Contact
            </NuxtLink>
          </li>
          <li class="nav-item mb-4">
            <NuxtLink
              to="/articles"
              class="nav-link text-lg font-semibold hover:text-main"
              >Articles</NuxtLink
            >
          </li>
          <li class="nav-item mb-4">
            <NuxtLink
              to="/join-our-team"
              class="nav-link text-lg font-semibold hover:text-main"
              @click="toggleMenu"
            >
              Join Our Team
            </NuxtLink>
          </li>
          <li class="nav-item mb-4">
            <NuxtLink
              v-if="!isLoggedIn"
              to="/forgot-password?claim=true"
              class="nav-link text-lg font-semibold hover:text-main"
              @click="toggleMenu"
              >Claim Student Account
            </NuxtLink>
          </li>
          <li class="nav-item mb-4">
            <NuxtLink
              v-if="!isLoggedIn"
              to="/login"
              class="nav-link text-lg font-semibold hover:text-main"
              @click="toggleMenu"
              >Login
            </NuxtLink>

            <NuxtLink
              v-else
              to="/dashboard/account"
              class="nav-link text-lg font-semibold hover:text-main"
              @click="toggleMenu"
            >
              Dashboard
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <!--    default nav -->
    <div class="edumim-nav">
      <div class="container">
        <nav class="navbar navbar-expand-md navbar-light">
          <NuxtLink class="navbar-brand" to="/"
            ><img
              src="assets/img/logo/logo-light-sm.png"
              alt="logo"
              class="w-[76px] h-[76px]"
          /></NuxtLink>
          <div class="navbar-collapse">
            <ul class="navbar-nav">
              <li class="nav-item">
                <NuxtLink to="/" class="nav-link text-base hover:text-main"
                  >Home</NuxtLink
                >
              </li>
              <li class="nav-item group relative">
                <a
                  href="#"
                  class="dropdown-toggle nav-link text-base hover:text-main"
                  >Our Services</a
                >

                <ul
                  class="dropdown-menu flex flex-wrap bg-white shadow-lg rounded-lg p-4"
                >
                  <!-- Language Section -->
                  <li class="nav-section w-full">
                    <span class="font-semibold text-gray-700 text-lg block"
                      >Languages</span
                    >
                    <div class="flex flex-wrap">
                      <a
                        href="/classes/french"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="fxemoji:franceflag"
                          class="w-6 h-6 text-blue-500"
                        />
                        <span>French for adults</span>
                      </a>
                      <a
                        href="/classes/french-kids"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="arcticons:ma-french-bank"
                          class="w-6 h-6 text-blue-500"
                        />
                        <span>French for kids</span>
                      </a>
                      <a
                        href="/classes/english"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="mdi:alphabetical"
                          class="w-6 h-6 text-green-500"
                        />
                        <span>English Language</span>
                      </a>
                      <a
                        href="/classes/yoruba"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="akar-icons:language"
                          class="w-6 h-6 text-yellow-500"
                        />
                        <span>Yorùbá</span>
                      </a>
                      <a
                        href="/classes/igbo"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="iconoir:african-tree"
                          class="w-6 h-6 text-yellow-500"
                        />
                        <span>Igbo</span>
                      </a>
                      <a
                        href="/classes/spanish"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="fxemoji:spanishflag"
                          class="w-6 h-6 text-red-500"
                        />
                        <span>Spanish</span>
                      </a>
                    </div>
                  </li>

                  <!-- Skill Development Section -->
                  <li class="nav-section w-full mt-4">
                    <span class="font-semibold text-gray-700 text-lg block"
                      >Skill Development</span
                    >
                    <div class="flex flex-wrap">
                      <a
                        href="/speakflow"
                        class="!no-underline items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <span>🎯✨</span>
                        <span>Speakflow</span>
                      </a>
                      <a
                        href="/classes/self-paced-learning"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="mdi:timer-outline"
                          class="w-6 h-6 text-purple-500"
                        />
                        <span>Self-paced learning</span>
                      </a>
                      <a
                        href="/classes/literacy"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="mdi:book-outline"
                          class="w-6 h-6 text-orange-500"
                        />
                        <span>Literacy</span>
                      </a>
                      <a
                        href="/classes/mathematics"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="mdi:calculator"
                          class="w-6 h-6 text-blue-500"
                        />
                        <span>Mathematics</span>
                      </a>
                    </div>
                  </li>

                  <!-- Certification Section -->
                  <li class="nav-section w-full mt-4">
                    <span class="font-semibold text-gray-700 text-lg block"
                      >Certifications</span
                    >
                    <div class="flex flex-wrap">
                      <a
                        href="/classes/tef"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="mdi:certificate"
                          class="w-6 h-6 text-green-500"
                        />
                        <span>TEF/TCF class</span>
                      </a>
                      <a
                        href="/classes/ielts"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="mdi:certificate"
                          class="w-6 h-6 text-green-500"
                        />
                        <span>IELTS class</span>
                      </a>
                      <a
                        href="/classes/french-for-corporates"
                        class="!no-underline flex items-center space-x-2 px-2 w-1/3 hover:bg-red-100 rounded-md"
                      >
                        <Icon
                          icon="mdi:briefcase-outline"
                          class="w-6 h-6 text-teal-500"
                        />
                        <span>French for corporates</span>
                      </a>
                    </div>
                  </li>
                </ul>
              </li>

              <li class="nav-item">
                <!-- <NuxtLink
                  to="/events"
                  class="nav-link text-base hover:text-main"
                  >Events</NuxtLink
                > -->
                <a
                  href="https://selar.com/m/TosinShokunbi"
                  target="_blank"
                  class="nav-link text-base hover:text-main"
                  >Shop Ebooks</a
                >
              </li>
              <li class="nav-item">
                <NuxtLink to="/about" class="nav-link text-base hover:text-main"
                  >About</NuxtLink
                >
              </li>
              <li class="nav-item group relative">
                <NuxtLink
                  to="/contact"
                  class="nav-link text-base hover:text-main"
                  >Contact</NuxtLink
                >

                <Card
                  class="dropdown-menu w-screen absolute left-0 mt-2 bg-white shadow-lg rounded-lg"
                >
                  <CardHeader class="p-4 border-b border-gray-200">
                    <CardTitle class="text-lg font-bold text-gray-800"
                      >Talk to us</CardTitle
                    >
                    <CardDescription class="text-sm text-gray-500"
                      >Get in contact with us in one click.
                    </CardDescription>
                  </CardHeader>

                  <CardContent class="p-4">
                    <div class="flex flex-col">
                      <!-- WhatsApp -->
                      <a
                        href="https://wa.me/447456275646"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="flex items-center space-x-4 p-4 rounded-md hover:bg-red-100 text-decoration-none"
                      >
                        <div class="rounded-full border border-gray-300 p-2">
                          <Icon
                            icon="mdi:whatsapp"
                            class="w-8 h-8 text-green-500"
                          />
                        </div>
                        <div class="flex flex-col">
                          <span class="font-medium text-gray-700"
                            >WhatsApp</span
                          >
                          <span class="text-sm text-gray-500"
                            >Chat on WhatsApp</span
                          >
                        </div>
                      </a>

                      <!-- Email -->
                      <a
                        href="mailto:info@learnguage.online"
                        class="flex items-center space-x-4 p-4 rounded-md hover:bg-red-100 text-decoration-none"
                      >
                        <div class="rounded-full border border-gray-300 p-2">
                          <Icon
                            icon="mdi:email-outline"
                            class="w-8 h-8 text-blue-500"
                          />
                        </div>
                        <div class="flex flex-col">
                          <span class="font-medium text-gray-700"
                            >Email Us</span
                          >
                          <span class="text-sm text-gray-500"
                            >info@learnguage.online</span
                          >
                        </div>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </li>

              <li class="nav-item">
                <NuxtLink
                  to="/articles"
                  class="nav-link text-base hover:text-main"
                  >Articles</NuxtLink
                >
              </li>

              <li class="nav-item">
                <NuxtLink
                  to="/join-our-team"
                  class="nav-link text-base hover:text-main"
                  >Join Our Team
                </NuxtLink>
              </li>
            </ul>
          </div>
          <!-- <SearchComponent /> -->
          <div class="ml-auto">
            <NuxtLink
              v-if="!isLoggedIn"
              to="/forgot-password?claim=true"
              class="ml-4 text-gray-500 text-sm hover:text-main text-decoration-none"
              >Claim Account
            </NuxtLink>

            <NuxtLink
              v-if="!isLoggedIn"
              to="/login"
              class="ml-3 text-white text-sm bg-main px-4 py-2 rounded-md hover:opacity-90 text-decoration-none"
              >Login
            </NuxtLink>

            <NuxtLink
              v-else
              to="/dashboard/account"
              class="ml-6 text-gray-500 text-base hover:text-main text-decoration-none"
            >
              Dashboard
            </NuxtLink>
          </div>
          <!--          <div class="nav-btn">-->
          <!--            <a href="#" class="default-btn">Start Free Trial</a>-->
          <!--          </div>-->
        </nav>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { Icon } from "@iconify/vue";
import { Card, CardContent } from "~/components/ui/card";
import { useAuthStore } from "~/store/account";
import {useNavStore} from "~/store/actions";

const authStore = useAuthStore();
const nav = useNavStore();

const menuOpen = ref(nav.menuOpen);
const dropdownOpen = ref(nav.dropdownOpen);
const isLoggedIn = computed(() => {
  return authStore.isAuthenticated;
});

const toggleMenu = () => {
  // menuOpen.value = !menuOpen.value;
  nav.toggleBoth();
};

const toggleDropdown = () => {
  // dropdownOpen.value = !dropdownOpen.value;
  nav.toggleDropdown();
};

watch(
    () => nav.menuOpen,
    (newValue) => {
      menuOpen.value = newValue;
    }
);

watch(
    () => nav.dropdownOpen,
    (newValue) => {
      dropdownOpen.value = newValue;
    }
);
</script>

<style scoped>
.hamburger-menu {
  cursor: pointer;
}

.mobile-menu {
  background-color: white;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
