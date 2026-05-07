<template>
  <div>
    <div class="container mx-auto px-4 mb-12">
      <div class="grid grid-cols-12 gap-4 justify-center items-center">
        <div class="col-span-12 text-left">
          <h1>Contact i2i</h1>

          <form @submit.prevent="submitForm" novalidate class="mx-2">
            <div class="grid grid-cols-1 gap-4">
              <div class="form-field">
                <label for="subject">Subject<span class="required-indicator" aria-hidden="true"> *</span></label>
                <input
                  id="subject"
                  v-model="subject"
                  type="text"
                  class="form-input"
                  :class="{ 'form-input--error': errors.subject }"
                  :aria-invalid="errors.subject ? 'true' : 'false'"
                  :aria-describedby="errors.subject ? 'subject-error' : undefined"
                  required
                  aria-required="true"
                  :disabled="successfullySubmitted"
                  placeholder="Enter subject"
                  maxlength="100"
                  @blur="validateField('subject')"
                />
                <div v-if="errors.subject" id="subject-error" class="form-error" role="alert">
                  {{ errors.subject }}
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div class="form-field">
                  <label for="firstname">First Name<span class="required-indicator" aria-hidden="true"> *</span></label>
                  <input
                    id="firstname"
                    v-model="firstname"
                    type="text"
                    class="form-input"
                    :class="{ 'form-input--error': errors.firstname }"
                    :aria-invalid="errors.firstname ? 'true' : 'false'"
                    :aria-describedby="errors.firstname ? 'firstname-error' : undefined"
                    required
                    aria-required="true"
                    :disabled="successfullySubmitted"
                    placeholder="Enter first name"
                    maxlength="100"
                    @blur="validateField('firstname')"
                  />
                  <div v-if="errors.firstname" id="firstname-error" class="form-error" role="alert">
                    {{ errors.firstname }}
                  </div>
                </div>
              </div>
              <div>
                <div class="form-field">
                  <label for="lastname">Last Name<span class="required-indicator" aria-hidden="true"> *</span></label>
                  <input
                    id="lastname"
                    v-model="lastname"
                    type="text"
                    class="form-input"
                    :class="{ 'form-input--error': errors.lastname }"
                    :aria-invalid="errors.lastname ? 'true' : 'false'"
                    :aria-describedby="errors.lastname ? 'lastname-error' : undefined"
                    required
                    aria-required="true"
                    :disabled="successfullySubmitted"
                    placeholder="Enter last name"
                    maxlength="100"
                    @blur="validateField('lastname')"
                  />
                  <div v-if="errors.lastname" id="lastname-error" class="form-error" role="alert">
                    {{ errors.lastname }}
                  </div>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div class="form-field">
                  <label for="email">Email<span class="required-indicator" aria-hidden="true"> *</span></label>
                  <input
                    id="email"
                    v-model="email"
                    type="email"
                    class="form-input"
                    :class="{ 'form-input--error': errors.email }"
                    :aria-invalid="errors.email ? 'true' : 'false'"
                    :aria-describedby="errors.email ? 'email-error' : undefined"
                    required
                    aria-required="true"
                    :disabled="successfullySubmitted"
                    placeholder="Enter email address"
                    @blur="validateField('email')"
                  />
                  <div v-if="errors.email" id="email-error" class="form-error" role="alert">
                    {{ errors.email }}
                  </div>
                </div>
              </div>
              <div>
                <div class="form-field">
                  <label for="phone">Phone Number<span class="required-indicator" aria-hidden="true"> *</span></label>
                  <input
                    id="phone"
                    v-model="phone"
                    type="tel"
                    class="form-input"
                    :class="{ 'form-input--error': errors.phone }"
                    :aria-invalid="errors.phone ? 'true' : 'false'"
                    :aria-describedby="errors.phone ? 'phone-error' : undefined"
                    required
                    aria-required="true"
                    :disabled="successfullySubmitted"
                    placeholder="Enter phone number"
                    @blur="validateField('phone')"
                  />
                  <div v-if="errors.phone" id="phone-error" class="form-error" role="alert">
                    {{ errors.phone }}
                  </div>
                </div>
              </div>
            </div>

            <div class="form-field">
              <label for="message">Message<span class="required-indicator" aria-hidden="true"> *</span></label>
              <textarea
                id="message"
                v-model="message"
                class="form-input"
                :class="{ 'form-input--error': errors.message }"
                :aria-invalid="errors.message ? 'true' : 'false'"
                :aria-describedby="errors.message ? 'message-error' : undefined"
                required
                aria-required="true"
                :disabled="successfullySubmitted"
                placeholder="Enter your message"
                rows="6"
                @blur="validateField('message')"
              ></textarea>
              <div v-if="errors.message" id="message-error" class="form-error" role="alert">
                {{ errors.message }}
              </div>
            </div>

            <div
              v-if="valid === false && hasAttemptedSubmit"
              role="alert"
              aria-live="assertive"
              class="text-center mt-3"
              style="color: #b71c1c; font-weight: 700"
            >
              Please correct the errors above before submitting.
            </div>
            <div class="text-center mt-5" v-if="!successfullySubmitted">
              <button type="submit" class="form-btn-primary">Submit</button>&nbsp;&nbsp;&nbsp;
              <button type="button" class="form-btn-secondary" @click="clearForm">Clear</button>
            </div>
            <div
              class="text-center mt-5"
              style="color: green; font-weight: 900"
              v-else
            >
              Your form was successfully submitted!
              <div style="color: #111; font-weight: 400" class="mt-2">
                &laquo;&nbsp;<NuxtLink
                  to="/"
                  style="color: #111; font-weight: 400"
                  >Back to home</NuxtLink
                >
              </div>
            </div>
          </form>
        </div>
      </div>
      <div class="grid grid-cols-12">
        <!-- <v-col
          ><div class="text-center mt-5">
            <a href="mailto:i2i@illinois.gov">cja.i2i@illinois.gov</a>
          </div></v-col
        > -->
      </div>
    </div>
    <div style="height: 75px" class="hidden-md-and-up"></div>
  </div>
</template>

<script setup>
import DOMPurify from "dompurify";
import axios from "axios";

const api = axios.create({ timeout: 15000 });

function sanitizeString(str) {
  str = str.replace(/[^a-z0-9áéíóúñü \.,_-]/gim, "");
  return str.trim();
}

const valid = ref(false);
const successfullySubmitted = ref(false);
const hasAttemptedSubmit = ref(false);
const firstname = ref("");
const lastname = ref("");
const subject = ref("");
const phone = ref("");
const email = ref("");
const message = ref("");
const errors = ref({});

const nameRules = [
  (v) => !!v || "Name is required",
  (v) => (v && v.length <= 100) || "Name must be less than 100 characters",
];
const subjectRules = [
  (v) => !!v || "Subject is required",
  (v) => (v && v.length <= 100) || "Subject must be less than 100 characters",
];
const phoneRules = [(v) => !!v || "Contact phone number is required"];
const emailRules = [
  (v) => !!v || "E-mail is required",
  (v) =>
    /^(([^<>()[\]\\.,;:\s@']+(\.[^<>()\\[\]\\.,;:\s@']+)*)|('.+'))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
      v,
    ) || "E-mail must be valid",
];

const stripHtml = (str) => DOMPurify.sanitize(str).replace(/(<([^>]+)>)/gi, "");

const validateField = (fieldName) => {
  const value = ({ subject, firstname, lastname, email, phone, message })[fieldName].value;
  const rules = ({
    subject: subjectRules,
    firstname: nameRules,
    lastname: nameRules,
    email: emailRules,
    phone: phoneRules,
    message: [(v) => !!v || "Message is required"],
  })[fieldName];

  for (const rule of rules) {
    const result = rule(value);
    if (result !== true) {
      errors.value[fieldName] = result;
      return false;
    }
  }
  delete errors.value[fieldName];
  return true;
};

const validateAll = () => {
  const fields = ["subject", "firstname", "lastname", "email", "phone", "message"];
  let allValid = true;
  for (const f of fields) {
    if (!validateField(f)) allValid = false;
  }
  valid.value = allValid;
  return allValid;
};

const submitForm = async () => {
  hasAttemptedSubmit.value = true;
  if (!validateAll()) return;
  subject.value = sanitizeString(subject.value);

  const myForm = {
    type: "i2i Contact Form",
    subject: stripHtml(subject.value),
    firstname: stripHtml(firstname.value),
    lastname: stripHtml(lastname.value),
    email: stripHtml(email.value),
    phone: stripHtml(phone.value),
    message: stripHtml(message.value),
  };

  const axiosHeaders = {
    mode: "cors",
    headers: { "Content-Type": "application/json" },
  };

  const axiosDBSubmitData = {
    type: myForm.type,
    email: myForm.email,
    subject: myForm.subject,
    form: myForm,
  };

  try {
    await api.post(
      `https://i2i.icjia-api.cloud/api/forms`,
      { data: axiosDBSubmitData },
      axiosHeaders,
    );
  } catch (e) {
    // DB insert failed silently
  }

  try {
    await axios({
      method: "POST",
      data: myForm,
      url: "https://mail.icjia.cloud/internet/i2i",
    });
  } catch (err) {
    // Email send failed silently
  }

  successfullySubmitted.value = true;
};

const clearForm = () => {
  subject.value = "";
  firstname.value = "";
  lastname.value = "";
  email.value = "";
  phone.value = "";
  message.value = "";
  errors.value = {};
  valid.value = false;
  successfullySubmitted.value = false;
  hasAttemptedSubmit.value = false;
};

onMounted(() => {
  valid.value = false;
  successfullySubmitted.value = false;
});
</script>

<style scoped>
.form-field {
  margin-bottom: 1rem;
}

.form-field label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: #000;
  margin-bottom: 0.25rem;
}

.required-indicator {
  color: #b71c1c;
  font-weight: 700;
}

.form-input,
textarea.form-input {
  display: block;
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
  font-weight: 700;
  color: #000;
  background: #fff;
  border: 1px solid #000;
  border-radius: 4px;
  caret-color: #000;
  font-family: inherit;
}

.form-input::placeholder {
  color: #505050;
  opacity: 1;
  font-weight: 400;
}

.form-input:focus,
textarea.form-input:focus {
  outline: 2px solid #1976d2;
  outline-offset: 2px;
  border-color: #1976d2;
}

.form-input:disabled,
textarea.form-input:disabled {
  background: #f5f5f5;
  color: #505050;
  cursor: not-allowed;
}

.form-input--error {
  border-color: #b71c1c;
  border-width: 2px;
}

.form-error {
  color: #b71c1c;
  font-size: 0.875rem;
  font-weight: 700;
  margin-top: 0.25rem;
}

.form-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  min-height: 44px;
  min-width: 88px;
  padding: 0 16px;
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.0892857143em;
  text-transform: uppercase;
  cursor: pointer;
  box-shadow: 0 3px 1px -2px rgba(0,0,0,0.2),
              0 2px 2px 0 rgba(0,0,0,0.14),
              0 1px 5px 0 rgba(0,0,0,0.12);
  transition: background 0.2s;
}

.form-btn-primary:hover { background: #1565c0; }
.form-btn-primary:focus-visible { outline: 2px solid #1976d2; outline-offset: 2px; }
.form-btn-primary:disabled { background: #bdbdbd; cursor: not-allowed; }

.form-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  min-height: 44px;
  min-width: 88px;
  padding: 0 16px;
  background: #fff;
  color: #1976d2;
  border: 1px solid #1976d2;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.0892857143em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s;
}

.form-btn-secondary:hover { background: rgba(25, 118, 210, 0.08); }
.form-btn-secondary:focus-visible { outline: 2px solid #1976d2; outline-offset: 2px; }

.fluid {
  margin: 0;
  padding: 0;
}
</style>
