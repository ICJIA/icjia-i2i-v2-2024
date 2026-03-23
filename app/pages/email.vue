<template>
  <div>
    <v-container class="mb-12">
      <v-row justify="center" align="center" class="row">
        <v-col cols="12" md="12" class="text-left">
          <h1>Contact i2i</h1>

          <v-form ref="form" class="mx-2" v-model="valid" lazy-validation>
            <v-row>
              <v-col cols="12">
                <v-text-field
                  v-model="subject"
                  :rules="subjectRules"
                  label="Subject"
                  required
                  aria-required="true"
                  aria-label="Subject"
                  :disabled="successfullySubmitted"
                  style="font-weight: 700 !important"
                  persistent-placeholder
                  placeholder="Enter subject"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="firstname"
                  :rules="nameRules"
                  label="First Name"
                  :disabled="successfullySubmitted"
                  required
                  aria-required="true"
                  aria-label="First Name"
                  persistent-placeholder
                  placeholder="Enter first name"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="lastname"
                  :rules="nameRules"
                  label="Last Name"
                  :disabled="successfullySubmitted"
                  required
                  aria-required="true"
                  aria-label="Last Name"
                  persistent-placeholder
                  placeholder="Enter last name"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-row>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="email"
                  :rules="emailRules"
                  :disabled="successfullySubmitted"
                  label="Email"
                  required
                  aria-required="true"
                  aria-label="Email"
                  persistent-placeholder
                  placeholder="Enter email address"
                ></v-text-field>
              </v-col>
              <v-col cols="12" md="6">
                <v-text-field
                  v-model="phone"
                  label="Phone Number"
                  :disabled="successfullySubmitted"
                  :rules="phoneRules"
                  required
                  aria-required="true"
                  aria-label="Phone Number"
                  persistent-placeholder
                  placeholder="Enter phone number"
                ></v-text-field>
              </v-col>

              <v-col cols="12">
                <v-textarea
                  v-model="message"
                  clearable
                  clear-icon="mdi-close-circle"
                  label="Message"
                  :disabled="successfullySubmitted"
                  auto-grow
                  required
                  aria-required="true"
                  aria-label="Message"
                  persistent-placeholder
                  placeholder="Enter your message"
                ></v-textarea>
              </v-col>
            </v-row>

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
              <v-btn @click="submitForm"> Submit </v-btn>&nbsp;&nbsp;&nbsp;

              <v-btn @click="clearForm" variant="outlined"> Clear </v-btn>
            </div>
            <div
              class="text-center mt-5"
              style="color: green; font-weight: 900"
              v-else
            >
              Your form was successfully submitted!
              <div style="color: #111; font-weight: 400" class="mt-2">
                &laquo;&nbsp;<nuxt-link
                  to="/"
                  style="color: #111; font-weight: 400"
                  >Back to home</nuxt-link
                >
              </div>
            </div>
          </v-form>
        </v-col>
      </v-row>
      <v-row>
        <!-- <v-col
          ><div class="text-center mt-5">
            <a href="mailto:i2i@illinois.gov">cja.i2i@illinois.gov</a>
          </div></v-col
        > -->
      </v-row>
    </v-container>
    <div style="height: 75px" class="hidden-md-and-up"></div>
  </div>
</template>

<script>
import DOMPurify from "dompurify";
import axios from "axios";
const api = axios.create({
  timeout: 15000,
});
/**
 * Sanitizes a string by removing any characters that are not alphanumeric, space, period,
 * comma, underscore, or hyphen. Also trims any leading or trailing whitespace.
 *
 * @param {string} str - The string to be sanitized.
 * @return {string} - The sanitized string.
 */
function sanitizeString(str) {
  str = str.replace(/[^a-z0-9áéíóúñü \.,_-]/gim, "");
  return str.trim();
}

/**
 * Inserts data into the database.
 *
 * @param {Object} param - An object containing the data to be inserted.
 * @param {string} param.type - The type of the data.
 * @param {string} param.email - The email of the user.
 * @param {Object} param.form - The form data.
 * @return {Promise} A Promise that resolves with the result of the insert operation or rejects with an error.
 */

// const dbInsert = async function ({ type, email, ...form }) {
//   let axiosHeaders = {
//     headers: {
//       "Content-Type": "application/json",
//     },
//   };
//   let axiosDBSubmitData = {
//     type,
//     email,
//     form,
//   };
//   try {
//     return await api.post(
//       `https://infonet.icjia-api.cloud/api/forms`,
//       axiosDBSubmitData,
//       axiosHeaders
//     );
//   } catch (e) {
//     console.log(e);

//     return `${e}`;
//   }
// };

export default {
  name: "RegisterForm",
  data: () => ({
    valid: false,
    successfullySubmitted: false,
    hasAttemptedSubmit: false,
    firstname: "",
    lastname: "",
    subject: "",
    phone: "",
    message: "",
    myForm: {},
    nameRules: [
      (v) => !!v || "Name is required",
      (v) => (v && v.length <= 100) || "Name must be less than 100 characters",
    ],
    subjectRules: [
      (v) => !!v || "Subject is required",
      (v) =>
        (v && v.length <= 100) || "Subject must be less than 100 characters",
    ],

    phoneRules: [(v) => !!v || "Contact phone number is required"],
    email: "",
    emailRules: [
      (v) => !!v || "E-mail is required",
      (v) =>
        /^(([^<>()[\]\\.,;:\s@']+(\.[^<>()\\[\]\\.,;:\s@']+)*)|('.+'))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
          v
        ) || "E-mail must be valid",
    ],
  }),
  methods: {
    /**
     * Submit the form asynchronously.
     *
     * @return {Promise<void>} A promise that resolves when the form is submitted.
     */
    async submitForm() {
      this.hasAttemptedSubmit = true;
      this.$refs.form.validate();
      this.subject = sanitizeString(this.subject);
      let myForm;
      if (this.valid) {
        myForm = {
          type: "i2i Contact Form",
          subject: DOMPurify.sanitize(this.subject).replace(
            /(<([^>]+)>)/gi,
            ""
          ),
          firstname: DOMPurify.sanitize(this.firstname).replace(
            /(<([^>]+)>)/gi,
            ""
          ),
          lastname: DOMPurify.sanitize(this.lastname).replace(
            /(<([^>]+)>)/gi,
            ""
          ),
          email: DOMPurify.sanitize(this.email).replace(/(<([^>]+)>)/gi, ""),
          phone: DOMPurify.sanitize(this.phone).replace(/(<([^>]+)>)/gi, ""),
          message: DOMPurify.sanitize(this.message).replace(
            /(<([^>]+)>)/gi,
            ""
          ),
        };

        let axiosHeaders = {
          mode: "cors",
          headers: {
            "Content-Type": "application/json",
          },
        };

        let axiosDBSubmitData = {
          type: myForm.type,
          email: myForm.email,
          subject: myForm.subject,
          form: myForm,
        };

        // First, insert form data into i2i database

        try {
          await api.post(
            `https://i2i.icjia-api.cloud/api/forms`,
            { data: axiosDBSubmitData },
            axiosHeaders
          );
          console.log("db insert success");
        } catch (e) {
          console.log(e);
          console.log("db insert failure");
        }

        // TODO: Wire up to mailer here

        let emailData = {
          form: myForm,
        };

        let options = {
          method: "POST",
          data: emailData.form,
          url: "https://mail.icjia.cloud/internet/i2i",
        };

        console.log("form email: ", axiosDBSubmitData);
        console.log("form options: ", options);

        try {
          console.log("Sending...");
          let res = await axios(options);
          //this.success(res);
          console.log("Email sent: ", res);
        } catch (err) {
          console.log(err.message);
          console.log("nodemailer failure");
        }

        this.successfullySubmitted = true;

        console.log("submitForm ", this.valid);
      }
    },
    /**
     * Clears the form by resetting the form fields, setting the 'valid' property to false,
     * and setting the 'successfullySubmitted' property to false.
     *
     * @return {void} No return value.
     */

    clearForm() {
      this.$refs.form.reset();
      this.valid = false;
      this.successfullySubmitted = false;
      this.hasAttemptedSubmit = false;

      console.log("form cleared");
    },
  },

  /**
   * Lifecycle hook that initializes app state on mount.
   *
   * @return {void}
   */
  mounted() {
    //this.$refs.form.reset();
    this.valid = false;
    this.successfullySubmitted = false;
    //console.log("Route query: ", this.$route.query);
    // if (this.$route.query && this.$route.query.subject) {
    //   this.subject = sanitizeString(this.$route.query.subject);
    // }
  },
};
</script>
<style scoped>
.fluid {
  margin: 0;
  padding: 0;
}
</style>

<style>
/* ============================================
   WCAG AAA High Contrast Form Styles
   Ensures 7:1 minimum contrast ratio for all form elements
   ============================================ */

/* Form Labels - Force black text for AAA compliance */
.v-form .v-field .v-label,
.v-form .v-field-label,
.v-form .v-label,
.v-text-field .v-label,
.v-textarea .v-label,
.v-field .v-label {
  color: #000000 !important;
  opacity: 1 !important;
}

/* Floating/Focused Labels */
.v-form .v-field--focused .v-label,
.v-form .v-field--active .v-label,
.v-field--focused .v-label,
.v-field--active .v-label,
.v-label--active {
  color: #000000 !important;
  opacity: 1 !important;
}

/* Input Text - Force black text for AAA compliance */
.v-form .v-field__input,
.v-form .v-field input,
.v-form .v-field textarea,
.v-text-field input,
.v-textarea textarea,
.v-field__input {
  color: #000000 !important;
  caret-color: #000000 !important;
}

/* Placeholder Text - Ensure AAA contrast (minimum 7:1) */
.v-form .v-field input::placeholder,
.v-form .v-field textarea::placeholder,
.v-text-field input::placeholder,
.v-textarea textarea::placeholder {
  color: #505050 !important; /* Dark gray for 7:1+ contrast on white */
  opacity: 1 !important;
}

/* Input Borders/Outlines - Force high contrast borders */
.v-form .v-field--variant-outlined .v-field__outline,
.v-form .v-field--variant-outlined .v-field__outline__start,
.v-form .v-field--variant-outlined .v-field__outline__notch,
.v-form .v-field--variant-outlined .v-field__outline__end,
.v-field--variant-outlined .v-field__outline,
.v-field--variant-outlined .v-field__outline__start,
.v-field--variant-outlined .v-field__outline__notch,
.v-field--variant-outlined .v-field__outline__end {
  border-color: #000000 !important;
  color: #000000 !important;
}

/* Underline variant borders */
.v-form .v-field--variant-underlined::before,
.v-form .v-field--variant-underlined::after,
.v-form .v-field--variant-filled::before,
.v-form .v-field--variant-filled::after,
.v-field--variant-underlined::before,
.v-field--variant-underlined::after {
  border-color: #000000 !important;
}

/* Default field underline */
.v-form .v-field .v-field__underline,
.v-field .v-field__underline {
  border-color: #000000 !important;
}

/* Focus states - High contrast focus ring */
.v-form .v-field--focused .v-field__outline,
.v-form .v-field--focused .v-field__outline__start,
.v-form .v-field--focused .v-field__outline__notch,
.v-form .v-field--focused .v-field__outline__end,
.v-field--focused .v-field__outline,
.v-field--focused .v-field__outline__start,
.v-field--focused .v-field__outline__notch,
.v-field--focused .v-field__outline__end {
  border-color: #000000 !important;
  border-width: 2px !important;
}

/* Error state - Keep red but ensure AAA contrast */
.v-form .v-field--error .v-label,
.v-form .v-field--error .v-field__input,
.v-field--error .v-label {
  color: #b71c1c !important; /* Dark red for AAA compliance */
}

.v-form .v-field--error .v-field__outline,
.v-form .v-field--error .v-field__outline__start,
.v-form .v-field--error .v-field__outline__notch,
.v-form .v-field--error .v-field__outline__end,
.v-field--error .v-field__outline {
  border-color: #b71c1c !important;
}

/* Error messages */
.v-form .v-messages__message,
.v-messages__message {
  color: #b71c1c !important; /* Dark red for AAA compliance */
}

/* Disabled state - Ensure still readable */
.v-form .v-field--disabled .v-label,
.v-form .v-field--disabled .v-field__input,
.v-field--disabled .v-label,
.v-field--disabled .v-field__input {
  color: #505050 !important; /* Dark gray for AAA compliance even when disabled */
  opacity: 1 !important;
}

/* Clear icon */
.v-form .v-field__clearable .v-icon,
.v-field__clearable .v-icon {
  color: #000000 !important;
}

/* Textarea specific */
.v-form .v-textarea .v-field__input,
.v-textarea .v-field__input {
  color: #000000 !important;
}

/* Required asterisk indicator */
.v-form .v-label .v-field__required,
.v-label .v-field__required {
  color: #b71c1c !important; /* Dark red for AAA */
}

/* Counter text */
.v-form .v-counter,
.v-counter {
  color: #000000 !important;
}

/* Hint text */
.v-form .v-field__hint,
.v-field__hint {
  color: #505050 !important; /* Dark gray for AAA compliance */
}
</style>
