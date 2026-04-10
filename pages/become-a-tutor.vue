<template>
  <!-- Start Page Title Area -->

  <link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
  />
  <section class="page-title-area item-bg1">
    <div class="container">
      <div class="page-title-content text-center">
        <h2>Join Learnguage</h2>
        <p>Share your knowledge and passion with students worldwide!</p>
      </div>
    </div>
  </section>
  <!-- End Page Title Area -->

  <!-- Start Become an Instructor Area -->
  <div class="instructor-area">
    <div class="container">
      <div class="section-title">
        <h2>Become a <span class="highlight">Tutor</span> Today!</h2>
        <p>
          Tell us about yourself, and we'll get back to you within 24 hours.
        </p>
      </div>

      <div class="form-wrapper">
        <div class="form-container">
          <form class="tutor-form" @submit.prevent="handleSubmit">
            <div class="form-grid">
              <!-- Teacher Name -->
              <div class="form-group">
                <label for="teacherName" class="form-label">Name</label>
                <input
                  id="teacherName"
                  type="text"
                  name="teacherName"
                  class="form-input"
                  v-model="form.teacherName"
                  required
                  placeholder="Enter your full name"
                />
                <div v-if="errors.teacherName" class="error-message">
                  {{ errors.teacherName }}
                </div>
                <span class="help-text">Students will see your name.</span>
              </div>

              <!-- Profile Image -->
              <div class="form-group">
                <label for="profileImage" class="form-label"
                  >Profile Image</label
                >
                <div @click="profileImage!.click()" class="file-input-wrapper">
                  <input
                    type="file"
                    ref="profileImage"
                    class="file-input"
                    accept="image/*"
                    @change="handleProfileImageUpload"
                    required
                  />
                  <div class="file-input-display">
                    <svg
                      class="file-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7,10 12,15 17,10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    <span class="file-text">{{
                      form.profileImage
                        ? form.profileImage.name
                        : "Choose profile image"
                    }}</span>
                  </div>
                </div>
                <div v-if="errors.profileImage" class="error-message">
                  {{ errors.profileImage }}
                </div>
                <span class="help-text"
                  >Students will see your profile image. (Max 5 MB)</span
                >
              </div>

              <!-- Teacher Email -->
              <div class="form-group">
                <label for="email" class="form-label">Email</label>
                <input
                  id="email"
                  type="text"
                  name="email"
                  class="form-input"
                  v-model="form.email"
                  required
                  placeholder="Enter your email"
                />
                <div v-if="errors.email" class="error-message">
                  {{ errors.email }}
                </div>
              </div>

              <!-- Teacher Phone -->
              <div class="form-group">
                <label for="phone" class="form-label">Phone Number</label>
                <input
                  id="phone"
                  type="text"
                  name="phone"
                  class="form-input"
                  v-model="form.phone"
                  required
                  placeholder="Enter your phone number"
                />
                <div v-if="errors.phone" class="error-message">
                  {{ errors.phone }}
                </div>
                <span class="help-text">Include your country code.</span>
              </div>

              <!-- Intro Video (Optional) -->
              <div class="form-group">
                <label for="introVideo" class="form-label"
                  >Intro Video <span class="optional">(Optional)</span></label
                >
                <div @click="introVideo!.click()" class="file-input-wrapper">
                  <input
                    ref="introVideo"
                    type="file"
                    name="introVideo"
                    class="file-input"
                    accept="video/*"
                    @change="handleIntroVideoUpload"
                  />
                  <div class="file-input-display">
                    <svg
                      class="file-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <polygon points="23 7 16 12 23 17 23 7" />
                      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                    </svg>
                    <span class="file-text">{{
                      form.introVideo
                        ? form.introVideo.name
                        : "Choose intro video"
                    }}</span>
                  </div>
                </div>
                <div v-if="errors.introVideo" class="error-message">
                  {{ errors.introVideo }}
                </div>
                <span class="help-text"
                  >Students will see your intro video.</span
                >
              </div>

              <!-- Tuition Rate (CAD/hour) -->
              <div class="form-group">
                <label for="pricePerHour" class="form-label"
                  >Tuition Rate ($CAD/hour)</label
                >
                <div class="input-with-icon">
                  <span class="input-icon">$</span>
                  <input
                    id="pricePerHour"
                    type="number"
                    name="pricePerHour"
                    class="form-input with-icon"
                    v-model.number="form.pricePerHour"
                    required
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                </div>
                <div v-if="errors.pricePerHour" class="error-message">
                  {{ errors.pricePerHour }}
                </div>
              </div>

              <!-- Years of Experience -->
              <div class="form-group">
                <label for="experience" class="form-label"
                  >Experience (Years)</label
                >
                <input
                  id="experience"
                  type="number"
                  name="experience"
                  class="form-input"
                  v-model.number="form.experience"
                  :min="0"
                  required
                  placeholder="0"
                />
                <div v-if="errors.experience" class="error-message">
                  {{ errors.experience }}
                </div>
              </div>

              <!-- Subject Taught -->
              <div class="form-group">
                <label for="subject" class="form-label">Subject</label>
                <input
                  id="subject"
                  name="subject"
                  class="form-input"
                  v-model="form.subject"
                  required
                  placeholder="Select or type a subject"
                  list="subjects"
                />
                <datalist id="subjects">
                  <option
                    v-for="subject in subjects"
                    :key="subject.value"
                    :value="subject.text"
                  />
                </datalist>
                <div v-if="errors.subject" class="error-message">
                  {{ errors.subject }}
                </div>
                <span class="help-text"
                  >Choose from the list or enter a custom subject.</span
                >
              </div>
            </div>

            <!-- Description -->
            <div class="form-group full-width">
              <label for="description" class="form-label">About Yourself</label>
              <textarea
                id="description"
                name="description"
                class="form-textarea"
                v-model="form.description"
                rows="4"
                required
                placeholder="Tell us about yourself, your teaching experience, and what makes you passionate about education..."
              ></textarea>
              <div v-if="errors.description" class="error-message">
                {{ errors.description }}
              </div>
              <span class="help-text"
                >Students will read your description.</span
              >
            </div>

            <!-- CV Upload -->
            <div class="form-group full-width">
              <label for="cvUpload" class="form-label">CV / Certificates</label>
              <div @click="cvUpload!.click()" class="file-input-wrapper">
                <input
                  ref="cvUpload"
                  type="file"
                  class="file-input"
                  @change="handleCVUpload"
                  accept=".pdf,.doc,.docx"
                  required
                />
                <div class="file-input-display">
                  <svg
                    class="file-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"
                    />
                  </svg>
                  <span class="file-text">{{
                    form.cv ? form.cv.name : "Choose CV or certificates"
                  }}</span>
                </div>
              </div>
              <div v-if="errors.cv" class="error-message">{{ errors.cv }}</div>
              <span class="help-text"
                >Upload your CV, resume, or teaching certificates (PDF, DOC,
                DOCX)</span
              >
            </div>

            <div class="password-wrapper">
              <input
                id="password"
                :type="showPassword ? 'text' : 'password'"
                name="password"
                class="form-input password-input"
                v-model="form.password"
                required
                placeholder="Create a password"
              />
              <i
                class="fas"
                :class="showPassword ? 'fa-eye-slash' : 'fa-eye'"
                @click="togglePassword"
                title="Show/Hide Password"
              ></i>
            </div>

            <!-- Error display -->
            <div v-if="errors.password" class="error-message">
              {{ errors.password }}
            </div>

            <span class="help-text">
              Choose a strong password (min 8 characters).
            </span>

            <div v-if="form.password" class="password-strength">
              Password Strength:
              <span :class="passwordStrengthClass">{{ passwordStrength }}</span>
            </div>

            <!-- Submission Button -->
            <div class="submit-section">
              <button type="submit" class="default-btn" :disabled="isLoading">
                <span v-if="!isLoading"
                  ><i class="bx bx-paper-plane"></i> Send</span
                >
                <Loader v-else />
              </button>
              <p v-if="submitError" class="submit-error">{{ submitError }}</p>
            </div>
          </form>
        </div>
      </div>

      <!-- Submission Dialog -->
      <Dialog :open="showDialog">
        <DialogContent class="dialog-content">
          <DialogHeader>
            <DialogTitle class="dialog-title"
              >Submission Successful</DialogTitle
            >
            <DialogDescription class="dialog-description">
              Your profile has been successfully submitted! ✅
            </DialogDescription>
          </DialogHeader>
          <div class="dialog-image">
            <img
              src="../assets/img/icon/success_400x300.gif"
              alt="Success"
              class="success-image"
            />
          </div>
          <DialogFooter>
            <button class="default-btn dialog-btn" @click="closeDialog">
              Close
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  </div>
  <!-- End Become an Instructor Area -->
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import Loader from "~/components/partials/loader.vue";
import { tutorCvSubmission } from "~/queries/tutor-cv-submission";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const subjects = ref<{ value: string; text: string }[]>([]);

const fetchSubjects = () => {
  subjects.value = [
    { value: "french-for-kids", text: "French for Kids" },
    { value: "french", text: "French" },
    { value: "english", text: "English" },
    { value: "yoruba", text: "Yoruba" },
    { value: "igbo", text: "Igbo" },
    { value: "hausa", text: "Hausa" },
    { value: "spanish", text: "Spanish" },
    { value: "arabic", text: "Arabic" },
    { value: "mandarin", text: "Mandarin" },
    { value: "german", text: "German" },
    { value: "italian", text: "Italian" },
    { value: "portuguese", text: "Portuguese" },
    { value: "japanese", text: "Japanese" },
    { value: "korean", text: "Korean" },
    { value: "russian", text: "Russian" },
    { value: "hindi", text: "Hindi" },
    { value: "urdu", text: "Urdu" },
    { value: "swahili", text: "Swahili" },
    { value: "zulu", text: "Zulu" },
    { value: "afrikaans", text: "Afrikaans" },
    { value: "literacy", text: "Literacy" },
    { value: "mathematics", text: "Mathematics" },
    { value: "biology", text: "Biology" },
    { value: "chemistry", text: "Chemistry" },
    { value: "physics", text: "Physics" },
    { value: "history", text: "History" },
    { value: "geography", text: "Geography" },
    { value: "coding", text: "Coding" },
    { value: "computer-science", text: "Computer Science" },
    { value: "programming", text: "Programming" },
    { value: "web-development", text: "Web Development" },
    { value: "data-science", text: "Data Science" },
    { value: "economics", text: "Economics" },
    { value: "business-studies", text: "Business Studies" },
    { value: "accounting", text: "Accounting" },
    { value: "art", text: "Art" },
    { value: "music", text: "Music" },
    { value: "physical-education", text: "Physical Education" },
    { value: "home-economics", text: "Home Economics" },
    { value: "religious-studies", text: "Religious Studies" },
    { value: "civics", text: "Civics" },
    { value: "government", text: "Government" },
    { value: "sociology", text: "Sociology" },
    { value: "psychology", text: "Psychology" },
    { value: "philosophy", text: "Philosophy" },
    { value: "law", text: "Law" },
    { value: "engineering", text: "Engineering" },
    { value: "medicine", text: "Medicine" },
    { value: "nursing", text: "Nursing" },
    { value: "pharmacy", text: "Pharmacy" },
    { value: "dentistry", text: "Dentistry" },
    { value: "veterinary-medicine", text: "Veterinary Medicine" },
    { value: "agriculture", text: "Agriculture" },
    { value: "environmental-science", text: "Environmental Science" },
    { value: "statistics", text: "Statistics" },
    { value: "calculus", text: "Calculus" },
    { value: "algebra", text: "Algebra" },
    { value: "geometry", text: "Geometry" },
    { value: "trigonometry", text: "Trigonometry" },
    { value: "literature", text: "Literature" },
    { value: "creative-writing", text: "Creative Writing" },
    { value: "journalism", text: "Journalism" },
    { value: "public-speaking", text: "Public Speaking" },
    { value: "debate", text: "Debate" },
    { value: "drama", text: "Drama" },
    { value: "theater", text: "Theater" },
    { value: "film-studies", text: "Film Studies" },
    { value: "media-studies", text: "Media Studies" },
    { value: "graphic-design", text: "Graphic Design" },
    { value: "photography", text: "Photography" },
    { value: "animation", text: "Animation" },
    { value: "game-development", text: "Game Development" },
    { value: "robotics", text: "Robotics" },
    { value: "ai-ml", text: "Artificial Intelligence & Machine Learning" },
    { value: "cybersecurity", text: "Cybersecurity" },
    { value: "networking", text: "Networking" },
    { value: "database-management", text: "Database Management" },
    { value: "software-engineering", text: "Software Engineering" },
    { value: "mobile-development", text: "Mobile Development" },
    { value: "cloud-computing", text: "Cloud Computing" },
    { value: "devops", text: "DevOps" },
    { value: "blockchain", text: "Blockchain" },
    { value: "cryptocurrency", text: "Cryptocurrency" },
    { value: "finance", text: "Finance" },
    { value: "marketing", text: "Marketing" },
    { value: "entrepreneurship", text: "Entrepreneurship" },
    { value: "management", text: "Management" },
    { value: "human-resources", text: "Human Resources" },
    { value: "international-relations", text: "International Relations" },
    { value: "political-science", text: "Political Science" },
    { value: "anthropology", text: "Anthropology" },
    { value: "archaeology", text: "Archaeology" },
    { value: "linguistics", text: "Linguistics" },
    { value: "translation", text: "Translation" },
    { value: "esl", text: "English as a Second Language (ESL)" },
    { value: "efl", text: "English as a Foreign Language (EFL)" },
    {
      value: "tesol",
      text: "Teaching English to Speakers of Other Languages (TESOL)",
    },
    { value: "tefl", text: "Teaching English as a Foreign Language (TEFL)" },
    { value: "tef-tcf-delf-coaching", text: "TEF/TCF/DELF Coaching" },
    { value: "animations", text: "Animations" },
    {
      value: "literacy-reading-english",
      text: "Literacy (Reading in English)",
    },
  ];
};

onMounted(() => {
  fetchSubjects();
});

const isLoading = ref(false);
const showDialog = ref(false);
const submitError = ref("");

const router = useRouter();

const profileImage = ref<HTMLInputElement | null>(null);
const introVideo = ref<HTMLInputElement | null>(null);
const cvUpload = ref<HTMLInputElement | null>(null);

// Frontend size limits
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5 MB

interface FormDataFields {
  teacherName: string;
  profileImage: File | null;
  introVideo: File | null;
  pricePerHour: number | null;
  description: string;
  experience: number | null;
  subject: string;
  cv: File | null;
  password: string;
  email: string;
  phone: string;
}

const form = reactive<FormDataFields>({
  teacherName: "",
  profileImage: null,
  introVideo: null,
  pricePerHour: null,
  description: "",
  experience: null,
  subject: "",
  cv: null,
  password: "",
  email: "",
  phone: "",
});

const errors = ref<Record<string, string>>({
  teacherName: "",
  profileImage: "",
  pricePerHour: "",
  description: "",
  experience: "",
  subject: "",
  cv: "",
  password: "",
  email: "",
  phone: "",
  introVideo: "",
});

const passwordStrength = computed(() => {
  const password = form.password;
  if (!password) return "";
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  if (score <= 2) return "Weak";
  if (score <= 4) return "Fair";
  if (score <= 5) return "Strong";
  return "Very Strong";
});

const passwordStrengthClass = computed(() => {
  const strength = passwordStrength.value;
  if (strength === "Weak") return "weak";
  if (strength === "Fair") return "fair";
  if (strength === "Strong") return "strong";
  if (strength === "Very Strong") return "very-strong";
  return "";
});

function handleProfileImageUpload(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0] || null;

  if (!file) {
    form.profileImage = null;
    errors.value.profileImage = "Profile image is required.";
    return;
  }

  if (file.size > MAX_IMAGE_SIZE) {
    const sizeMb = (file.size / 1024 / 1024).toFixed(2);
    errors.value.profileImage = `Profile image is too large (${sizeMb} MB). Maximum allowed size is 5 MB.`;
    // Clear the input so user can re-select
    (event.target as HTMLInputElement).value = "";
    form.profileImage = null;
    return;
  }

  form.profileImage = file;
  errors.value.profileImage = "";
}

function handleIntroVideoUpload(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0] || null;

  if (!file) return;

  const video = document.createElement("video");
  video.preload = "metadata";

  video.onloadedmetadata = () => {
    window.URL.revokeObjectURL(video.src); // Clean up

    const duration = video.duration;
    const size = file.size;
    const MAX_DURATION_SECONDS = 30; // 30 seconds
    const MAX_FILE_SIZE = 60 * 1024 * 1024; // 60 MB

    if (duration > MAX_DURATION_SECONDS) {
      errors.value.introVideo = `Video is too long. Maximum allowed length is ${MAX_DURATION_SECONDS} seconds.`;
      (event.target as HTMLInputElement).value = ""; // Clear input
      form.introVideo = null;
    } else {
      errors.value.introVideo = ""; // Clear any previous error

      if (size > MAX_FILE_SIZE) {
        errors.value.introVideo = `Video is too large. Maximum allowed size is ${
          MAX_FILE_SIZE / 1024 / 1024
        } MB.`;
        (event.target as HTMLInputElement).value = ""; // Clear input
        form.introVideo = null;
        return;
      }

      form.introVideo = file; // Accept file
    }
  };

  video.onerror = () => {
    errors.value.introVideo =
      "Unable to read video file. Please select a valid video.";
    (event.target as HTMLInputElement).value = "";
    form.introVideo = null;
  };

  video.src = URL.createObjectURL(file);
}

function handleCVUpload(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0] || null;
  form.cv = file;
  errors.value.cv = file ? "" : "Please upload your CV.";
}

const validateForm = (): boolean => {
  let valid = true;
  if (!form.teacherName) {
    errors.value.teacherName = "Name is required.";
    valid = false;
  } else errors.value.teacherName = "";

  if (!form.profileImage) {
    errors.value.profileImage = "Profile image is required.";
    valid = false;
  }

  // Frontend enforcement: ensure image is not bigger than allowed
  if (form.profileImage && form.profileImage.size > MAX_IMAGE_SIZE) {
    errors.value.profileImage =
      "Profile image is too large. Maximum allowed size is 5 MB.";
    valid = false;
  }

  if (!form.email) {
    errors.value.email = "Email is required.";
    valid = false;
  }

  if (!form.phone) {
    errors.value.phone = "Phone Number is required.";
    valid = false;
  }

  if (form.pricePerHour === null || form.pricePerHour < 0) {
    errors.value.pricePerHour = "Enter a valid hourly rate.";
    valid = false;
  } else errors.value.pricePerHour = "";

  if (!form.description) {
    errors.value.description = "Description is required.";
    valid = false;
  } else errors.value.description = "";

  if (form.experience === null || form.experience < 0) {
    errors.value.experience = "Enter valid years of experience.";
    valid = false;
  } else errors.value.experience = "";

  if (!form.subject) {
    errors.value.subject = "Select a subject.";
    valid = false;
  } else errors.value.subject = "";

  if (!form.cv) {
    errors.value.cv = "Please upload your CV.";
    valid = false;
  } else errors.value.cv = "";

  if (!form.password || form.password.length < 8) {
    errors.value.password = "Password must be at least 8 characters.";
    valid = false;
  } else errors.value.password = "";

  return valid;
};

// State for password visibility
const showPassword = ref(false);

// Function to toggle password visibility
function togglePassword() {
  showPassword.value = !showPassword.value;
}

const handleSubmit = async () => {
  if (!validateForm()) return;

  isLoading.value = true;
  const payload = new FormData();
  payload.append("name", form.teacherName);
  if (form.profileImage) payload.append("profileImage", form.profileImage);
  payload.append("email", form.email.toLowerCase());
  payload.append("phone", form.phone);
  if (form.introVideo) payload.append("introVideo", form.introVideo);
  payload.append("pricePerHour", form.pricePerHour!.toString());
  payload.append("description", form.description);
  payload.append("experience", form.experience!.toString());
  payload.append("subject", form.subject);
  if (form.cv) payload.append("cv", form.cv);
  payload.append("password", form.password);

  try {
    await tutorCvSubmission(payload);
    showDialog.value = true;
    // Auto-redirect to tutor login after showing the confirmation dialog
    setTimeout(() => {
      router.push("/tutor-login");
    }, 2000);

    Object.assign(form, {
      teacherName: "",
      profileImage: null,
      introVideo: null,
      pricePerHour: null,
      description: "",
      experience: null,
      subject: "",
      cv: null,
      password: "",
    });
  } catch (err: any) {
    // Prefer server-provided message when available
    const msg =
      err?.response?.data?.message || err?.message || "Something went wrong.";

    // Map server messages to field-specific errors when possible
    if (/profile image/i.test(msg) || /profileImage/i.test(msg)) {
      errors.value.profileImage = msg;
    } else if (/cv/i.test(msg)) {
      errors.value.cv = msg;
    } else if (/video/i.test(msg) || /intro/i.test(msg)) {
      errors.value.introVideo = msg;
    } else {
      submitError.value = msg;
    }
  } finally {
    isLoading.value = false;
  }
};

function closeDialog() {
  showDialog.value = false;
  router.push("/tutor-login");
}
</script>

<style scoped>
/*background: linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%);*/

.instructor-area {
  padding: 6rem 0;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.section-title {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title h2 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
}

.highlight {
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
}

.section-title p {
  font-size: 1.125rem;
  color: #64748b;
  max-width: 500px;
  margin: 0 auto;
}

.form-wrapper {
  display: flex;
  justify-content: center;
}

.form-container {
  width: 100%;
  max-width: 800px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 3rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.tutor-form {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.full-width {
  grid-column: 1 / -1;
}

.form-label {
  font-weight: 600;
  color: #1e293b;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.5rem;
}

.optional {
  color: #64748b;
  font-weight: 400;
  text-transform: lowercase;
  font-size: 0.75rem;
}

.form-input {
  padding: 1rem 1.25rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
  background: white;
}

.form-input.with-icon {
  padding-left: 3rem;
}

.input-with-icon {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 1.25rem;
  top: 50%;
  transform: translateY(-50%);
  color: #64748b;
  font-weight: 600;
  z-index: 1;
}

.form-textarea {
  padding: 1rem 1.25rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  resize: vertical;
  min-height: 120px;
  font-family: inherit;
}

.form-textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
  background: white;
}

.select-wrapper {
  position: relative;
}

.form-select {
  width: 100%;
  padding: 1rem 1.25rem;
  padding-right: 3rem;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  appearance: none;
  cursor: pointer;
}

.form-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
  background: white;
}

.select-arrow {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  width: 20px;
  height: 20px;
  color: #64748b;
  pointer-events: none;
}

.file-input-wrapper {
  position: relative;
}

.file-input {
  position: absolute;
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.file-input-display {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border: 2px dashed #e2e8f0;
  border-radius: 12px;
  background: rgba(248, 250, 252, 0.8);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  cursor: pointer;
}

.file-input-display:hover {
  border-color: #667eea;
  background: rgba(102, 126, 234, 0.05);
}

.file-icon {
  width: 24px;
  height: 24px;
  color: #667eea;
  flex-shrink: 0;
}

.file-text {
  color: #64748b;
  font-size: 0.875rem;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.help-text {
  font-size: 0.75rem;
  color: #64748b;
  font-style: italic;
}

.error-message {
  color: #ef4444;
  font-size: 0.75rem;
  font-weight: 500;
}

.submit-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
}

/* Keep the existing button style */
.default-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border-radius: 10px;
  background: linear-gradient(90deg, #667eea, #764ba2);
  color: #fff;
  border: none;
  cursor: pointer;
}

.submit-error {
  color: #ef4444;
  font-size: 0.875rem;
  font-weight: 500;
  text-align: center;
}

/* Dialog Styles */
.dialog-content {
  max-width: 28rem;
}

.dialog-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  text-align: center;
}

.dialog-description {
  color: #64748b;
  text-align: center;
  font-size: 1rem;
}

.dialog-image {
  display: flex;
  justify-content: center;
  padding: 1rem 0;
}

.success-image {
  width: 10rem;
  height: auto;
  object-fit: contain;
}

.dialog-btn {
  width: 100%;
}

.password-wrapper {
  position: relative;
  width: 100%;
}

.password-wrapper .password-input {
  width: 100%;
  padding-right: 2.8rem; /* space for eye icon */
}

.password-wrapper i {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  color: #64748b;
  font-size: 1.1rem;
  transition: color 0.2s ease;
}

.password-wrapper i:hover {
  color: #4a90e2;
}

.password-strength {
  font-size: 0.75rem;
  margin-top: 0.25rem;
}

.password-strength .weak {
  color: #ef4444;
}

.password-strength .fair {
  color: #f59e0b;
}

.password-strength .strong {
  color: #10b981;
}

.password-strength .very-strong {
  color: #059669;
}

/* Responsive Design */
@media (max-width: 768px) {
  .page-title-content h2 {
    font-size: 2rem;
  }

  .section-title h2 {
    font-size: 2rem;
  }

  .form-container {
    padding: 2rem;
    margin: 0 1rem;
  }

  .form-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .container {
    padding: 0 1rem;
  }
}

@media (max-width: 480px) {
  .page-title-content h2 {
    font-size: 1.75rem;
  }

  .form-container {
    padding: 1.5rem;
  }
}
</style>
