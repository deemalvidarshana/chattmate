<!--
Copyright 2024-2026 ChatterMate

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
-->

<script setup lang="ts">
import ScalemiqLogo from '@/components/common/ScalemiqLogo.vue'
import { ref, computed, nextTick, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import type { OrganizationCreate } from '@/types/organization'
import { createOrganization, getSetupStatus } from '@/services/organization'
import { userService } from '@/services/user'
import { validatePassword, validateDomain, validateEmail, validateName, validateOrgName, type PasswordStrength } from '@/utils/validators'
import { extractApiError } from '@/utils/apiError'
import LegalLinks from '@/components/common/LegalLinks.vue'
// @ts-ignore
import { clientTz } from 'timezone-select-js'
import type { BusinessHoursDict } from '@/types/organization'

const router = useRouter()
const loading = ref(false)
const error = ref('')
const checkingOrganization = ref(true)

// Set once the account exists but no session was issued, because this
// deployment requires the address to be verified first.
const awaitingVerification = ref(false)
const verificationEmailSent = ref(false)
const submittedEmail = ref('')

// This view serves two jobs: first-run setup, and ongoing self-serve signup at
// /signup. It used to bounce anonymous visitors to /login as soon as ANY
// organization existed — correct while the backend allowed only one, but now
// that each visitor creates their own workspace that redirect would make signup
// unreachable for everyone after the first customer. Only an already
// authenticated user is sent away, since they have a workspace already.
onMounted(async () => {
    try {
        if (userService.isAuthenticated() && await getSetupStatus()) {
            router.push('/ai-agents')
        }
    } catch (e) {
        error.value = e instanceof Error ? e.message : 'Failed to check organization status'
    } finally {
        checkingOrganization.value = false
    }
})

// Sent with the signup but not asked for on this screen.
//
// Business hours previously occupied a seven-row grid of toggles and time
// selects — by far the largest thing on the page, and asked before the customer
// had seen the product at all. The defaults below are the common case, the
// timezone is read from the browser, and both are editable under
// Settings → Organization. Nothing is lost by not asking here, and the form
// now reads as the same short, single-column pane as the sign-in screen.
const defaultBusinessHours: BusinessHoursDict = {
    monday: { start: '09:00', end: '17:00', enabled: true },
    tuesday: { start: '09:00', end: '17:00', enabled: true },
    wednesday: { start: '09:00', end: '17:00', enabled: true },
    thursday: { start: '09:00', end: '17:00', enabled: true },
    friday: { start: '09:00', end: '17:00', enabled: true },
    saturday: { start: '09:00', end: '17:00', enabled: false },
    sunday: { start: '09:00', end: '17:00', enabled: false }
}

const orgData = ref<OrganizationCreate>({
    name: '',
    domain: '',
    admin_email: '',
    admin_name: '',
    admin_password: '',
    timezone: clientTz(),
    business_hours: defaultBusinessHours,
    settings: {}
})

const confirmPassword = ref('')
const passwordTouched = ref(false)
const passwordStrength = ref<PasswordStrength>({
    score: 0,
    hasMinLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false
})

const domainTouched = ref(false)
const isDomainValid = ref(false)
const orgNameTouched = ref(false)
const isOrgNameValid = ref(false)
const adminNameTouched = ref(false)
const isAdminNameValid = ref(false)
const emailTouched = ref(false)
const isEmailValid = ref(false)
const confirmTouched = ref(false)

const passwordsMatch = computed(
    () => confirmPassword.value.length > 0 && orgData.value.admin_password === confirmPassword.value
)

// Every requirement in the checklist below is one the backend also enforces via
// validate_password_strength(). Keeping the two in step matters: when the UI
// asked for 8 characters and the API demanded 10, signup failed with a message
// that contradicted the checklist the user had just satisfied.
const passwordMeetsPolicy = computed(() =>
    passwordStrength.value.hasMinLength &&
    passwordStrength.value.hasUpperCase &&
    passwordStrength.value.hasLowerCase &&
    passwordStrength.value.hasNumber &&
    passwordStrength.value.hasSpecialChar
)

const handleOrgNameInput = (name: string) => {
    if (!orgNameTouched.value && name.length > 0) orgNameTouched.value = true
    isOrgNameValid.value = validateOrgName(name)
}

const handleAdminNameInput = (name: string) => {
    if (!adminNameTouched.value && name.length > 0) adminNameTouched.value = true
    isAdminNameValid.value = validateName(name)
}

const handleEmailInput = (email: string) => {
    if (!emailTouched.value && email.length > 0) emailTouched.value = true
    isEmailValid.value = validateEmail(email)
}

const handlePasswordInput = (password: string) => {
    if (!passwordTouched.value && password.length > 0) passwordTouched.value = true
    passwordStrength.value = validatePassword(password)
}

const handleDomainInput = (domain: string) => {
    if (!domainTouched.value && domain.length > 0) domainTouched.value = true
    isDomainValid.value = validateDomain(domain)
}

const steps = [
    { label: 'Workspace', title: 'Create your workspace', description: 'Start with your business name and website.' },
    { label: 'Your details', title: 'Tell us about yourself', description: 'Use the work email you’ll sign in with.' },
    { label: 'Password', title: 'Set your password', description: 'Secure your account to finish creating your workspace.' },
]
const step = ref(0)
const acceptedLegalTerms = ref(false)
const stepHeading = ref<HTMLHeadingElement | null>(null)
const verificationHeading = ref<HTMLHeadingElement | null>(null)

async function goToStep(index: number) {
    error.value = ''
    step.value = index
    await nextTick()
    stepHeading.value?.focus()
}

function stepError(index: number): { message: string; field: string } | undefined {
    if (index === 0) {
        if (!validateOrgName(orgData.value.name)) return { message: 'Enter a valid workspace name.', field: 'orgName' }
        if (!validateDomain(orgData.value.domain)) return { message: 'Enter a company domain, like example.com.', field: 'domain' }
    }
    if (index === 1) {
        if (!validateName(orgData.value.admin_name)) return { message: 'Enter your name.', field: 'adminName' }
        if (!validateEmail(orgData.value.admin_email)) return { message: 'Enter a valid work email.', field: 'adminEmail' }
    }
    if (index === 2) {
        handlePasswordInput(orgData.value.admin_password)
        passwordTouched.value = true
        if (!passwordMeetsPolicy.value) return { message: 'Use a password that meets all the requirements below the field.', field: 'adminPassword' }
        if (!passwordsMatch.value) return { message: 'Make sure both passwords match.', field: 'confirmPassword' }
        if (!acceptedLegalTerms.value) return { message: 'Please confirm the Terms & Conditions and Privacy Policy.', field: 'signup-accept-legal' }
    }
}

const handleSubmit = async () => {
    if (loading.value) return

    for (let index = 0; index <= step.value; index++) {
        const invalid = stepError(index)
        if (invalid) {
            if (index !== step.value) await goToStep(index)
            error.value = invalid.message
            await nextTick()
            document.getElementById(invalid.field)?.focus()
            return
        }
    }
    if (step.value < steps.length - 1) {
        await goToStep(step.value + 1)
        return
    }

    loading.value = true
    error.value = ''

    try {
        const result = await createOrganization(orgData.value)
        if (result.email_verification_required) {
            submittedEmail.value = orgData.value.admin_email
            verificationEmailSent.value = result.email_verification_sent !== false
            awaitingVerification.value = true
            await nextTick()
            verificationHeading.value?.focus()
            return
        }
        router.push('/ai-agents')
    } catch (e) {
        // extractApiError, not e.message: axios puts a generic "Request failed
        // with status code 409" on the Error, while the reason the user needs
        // ("that email is already registered") is in response.data.detail.
        error.value = extractApiError(e, 'Failed to create workspace')
    } finally {
        loading.value = false
    }
}
</script>

<template>
    <div v-if="!checkingOrganization" class="auth-page">
        <main class="auth-shell">
            <header class="auth-masthead">
                <router-link to="/" class="auth-logo" aria-label="Scalemiq mini home">
                    <ScalemiqLogo tone="dark" />
                </router-link>
            </header>
            <div class="form-panel">
                <!-- Post-signup state: the account exists, the session does not. -->
                <template v-if="awaitingVerification">
                    <h1 ref="verificationHeading" tabindex="-1" class="auth-title">Check your inbox</h1>
                    <p class="auth-sub">
                        <template v-if="verificationEmailSent">
                            We sent a verification link to <strong>{{ submittedEmail }}</strong>.
                            Click it to activate your workspace and sign in.
                        </template>
                        <template v-else>
                            Your workspace was created, but we couldn't send the verification
                            email. Contact support and we'll activate it for you.
                        </template>
                    </p>
                    <div class="auth-form">
                        <router-link to="/login" class="auth-submit as-link">Back to sign in</router-link>
                        <p class="signup-prompt">
                            Wrong address, or nothing arrived?
                            <router-link to="/login" class="signup-link">Sign in to resend</router-link>
                        </p>
                    </div>
                </template>

                <template v-else>
                    <p class="auth-kicker">Step {{ step + 1 }} of {{ steps.length }}</p>
                    <h1 ref="stepHeading" tabindex="-1" class="auth-title">{{ steps[step]?.title }}</h1>
                    <p class="auth-sub">{{ steps[step]?.description }}</p>
                    <ol class="signup-progress" aria-label="Signup progress" role="list">
                        <li v-for="(item, index) in steps" :key="item.label"
                            :aria-current="index === step ? 'step' : undefined"
                            :class="{ completed: index < step }">
                            <span class="step-number" aria-hidden="true">{{ index < step ? '✓' : index + 1 }}</span>
                            <span>{{ item.label }}</span>
                        </li>
                    </ol>

                    <form @submit.prevent="handleSubmit" class="auth-form signup-form" novalidate>
                        <div v-if="step === 0" class="field">
                            <label for="orgName">Workspace name</label>
                            <input id="orgName" v-model="orgData.name" type="text" required
                                   :class="{ invalid: orgNameTouched && !isOrgNameValid }"
                                   @input="handleOrgNameInput(orgData.name)"
                                   placeholder="Acme Inc." autocomplete="organization" />
                            <p v-if="orgNameTouched && !isOrgNameValid" class="field-error">
                                Use 2–100 characters: letters, numbers, spaces, and - ' &amp; .
                            </p>
                        </div>

                        <div v-if="step === 0" class="field">
                            <label for="domain">Company domain</label>
                            <input id="domain" v-model="orgData.domain" type="text" required
                                   :class="{ invalid: domainTouched && !isDomainValid }"
                                   @input="handleDomainInput(orgData.domain)"
                                   placeholder="acme.com" autocomplete="url" />
                            <p v-if="domainTouched && !isDomainValid" class="field-error">
                                Enter a domain like acme.com — no https:// or trailing slash.
                            </p>
                        </div>

                        <div v-if="step === 1" class="field">
                            <label for="adminName">Your name</label>
                            <input id="adminName" v-model="orgData.admin_name" type="text" required
                                   :class="{ invalid: adminNameTouched && !isAdminNameValid }"
                                   @input="handleAdminNameInput(orgData.admin_name)"
                                   placeholder="Alex Morgan" autocomplete="name" />
                            <p v-if="adminNameTouched && !isAdminNameValid" class="field-error">
                                Use 2–100 characters: letters, numbers, spaces, hyphens and apostrophes.
                            </p>
                        </div>

                        <div v-if="step === 1" class="field">
                            <label for="adminEmail">Work email</label>
                            <input id="adminEmail" v-model="orgData.admin_email" type="email" required
                                   :class="{ invalid: emailTouched && !isEmailValid }"
                                   @input="handleEmailInput(orgData.admin_email)"
                                   placeholder="you@acme.com" autocomplete="email" />
                            <p v-if="emailTouched && !isEmailValid" class="field-error">
                                Please enter a valid email address.
                            </p>
                        </div>

                        <div v-if="step === 2" class="field">
                            <label for="adminPassword">Password</label>
                            <input id="adminPassword" v-model="orgData.admin_password" type="password" required
                                   @input="handlePasswordInput(orgData.admin_password)"
                                   placeholder="••••••••" autocomplete="new-password" />
                            <div v-if="passwordTouched" class="pw-meter">
                                <div class="pw-track">
                                    <div class="pw-fill"
                                         :style="{ width: `${(passwordStrength.score / 5) * 100}%` }"></div>
                                </div>
                                <ul class="pw-reqs">
                                    <li :class="{ met: passwordStrength.hasMinLength }">At least 8 characters</li>
                                    <li :class="{ met: passwordStrength.hasUpperCase }">An uppercase letter</li>
                                    <li :class="{ met: passwordStrength.hasLowerCase }">A lowercase letter</li>
                                    <li :class="{ met: passwordStrength.hasNumber }">A number</li>
                                    <li :class="{ met: passwordStrength.hasSpecialChar }">A special character (!@#$%^&amp;*)</li>
                                </ul>
                            </div>
                        </div>

                        <div v-if="step === 2" class="field">
                            <label for="confirmPassword">Confirm password</label>
                            <input id="confirmPassword" v-model="confirmPassword" type="password" required
                                   :class="{ invalid: confirmTouched && !passwordsMatch }"
                                   @blur="confirmTouched = true"
                                   placeholder="••••••••" autocomplete="new-password" />
                            <p v-if="confirmTouched && !passwordsMatch" class="field-error">
                                Passwords do not match.
                            </p>
                        </div>

                        <div v-if="error" class="auth-error" role="alert">{{ error }}</div>

                        <div v-if="step === 2" class="legal-note">
                            <input id="signup-accept-legal" v-model="acceptedLegalTerms" type="checkbox" required />
                            <label for="signup-accept-legal">
                                I agree to the <a href="/terms.html" class="signup-link">Terms &amp; Conditions</a>
                                and acknowledge the <a href="/privacy.html" class="signup-link">Privacy Policy</a>.
                            </label>
                        </div>

                        <div class="wizard-actions">
                            <button v-if="step > 0" type="button" class="auth-back" :disabled="loading"
                                    @click="goToStep(step - 1)">Back</button>
                            <button type="submit" class="auth-submit" :disabled="loading">
                                {{ loading ? 'Creating workspace…' : step < 2 ? 'Next' : 'Create workspace' }}
                            </button>
                        </div>

                        <p class="signup-prompt">
                            Already have an account?
                            <router-link to="/login" class="signup-link">Sign in</router-link>
                        </p>
                    </form>
                </template>
            </div>
            <LegalLinks />
        </main>
        <div class="auth-visual" aria-hidden="true"></div>

    </div>

    <div v-else class="loading-screen">
        <div class="loading-spinner"></div>
    </div>
</template>

<style scoped src="./ScalemiqAuth.css"></style>

<style scoped>
.field input.invalid {
    border-color: color-mix(in srgb, var(--auth-btn) 60%, transparent);
}

.field input:is(:autofill, :-webkit-autofill) {
    /* Signup stays light even when the application uses a dark theme. */
    box-shadow: 0 0 0 1000px var(--auth-card) inset;
    -webkit-text-fill-color: var(--auth-title);
    caret-color: var(--auth-title);
}

.field-error {
    font-size: 12.5px;
    color: var(--auth-btn);
    margin: 0;
}

/* Password strength */
.pw-meter { margin-top: 4px; }

.pw-track {
    height: 4px;
    background: var(--o08);
    border-radius: 999px;
    overflow: hidden;
    margin-bottom: 10px;
}

.pw-fill {
    height: 100%;
    background: var(--auth-btn);
    border-radius: 999px;
    transition: width 0.22s ease, background-color 0.22s ease;
}

.pw-reqs {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    column-gap: 14px;
    row-gap: 3px;
    font-size: 12.5px;
    color: var(--muted2);
}

.pw-reqs li {
    display: flex;
    align-items: center;
    gap: 8px;
}

.pw-reqs li::before {
    content: '○';
    font-size: 10px;
    color: var(--faint);
}

.pw-reqs li.met { color: var(--text3); }
.pw-reqs li.met::before { content: '●'; color: var(--accent-ink); }

.auth-error {
    color: var(--auth-btn);
    background: color-mix(in srgb, var(--auth-btn) 10%, transparent);
    border: 1px solid color-mix(in srgb, var(--auth-btn) 20%, transparent);
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 13.5px;
}


/* Same pill as the submit button, used where the action is navigation */
.auth-submit.as-link {
    display: block;
    text-align: center;
    text-decoration: none;
}

.legal-note {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-size: 12.5px;
    line-height: 1.55;
    color: var(--faint);
    margin: -4px 0 0;
}

.legal-note input {
    flex: 0 0 auto;
    margin: 3px 0 0;
    accent-color: var(--auth-btn);
}

.signup-progress {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 6px;
    margin: 0 0 16px;
    padding: 0;
    list-style: none;
    color: var(--muted);
    font-size: clamp(.7rem, 2vw, .81rem);
}

.signup-progress li {
    display: flex;
    align-items: center;
    gap: 5px;
    padding-bottom: 8px;
    border-bottom: 2px solid var(--o12);
}
.signup-progress li[aria-current="step"], .signup-progress li.completed {
    color: var(--auth-focus);
    border-color: var(--auth-focus);
}
.step-number {
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--o08);
    width: 19px;
    height: 19px;
    flex-shrink: 0;
}
.signup-progress li[aria-current="step"] .step-number {
    background: var(--auth-btn);
    color: var(--auth-btn-text);
}
.auth-title:focus { outline: none; }
.signup-form { gap: 12px; }
.wizard-actions { display: flex; align-items: stretch; gap: 10px; }
.auth-back {
    min-height: 46px;
    padding: 0 20px;
    background: transparent;
    border: 1px solid var(--o16);
    border-radius: 0;
    color: var(--auth-title);
    cursor: pointer;
    font: inherit;
}
.auth-back:not(:disabled):hover { background: var(--o06); }
.auth-back:disabled { opacity: .48; cursor: not-allowed; }

.loading-screen {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg);
}

.loading-spinner {
    width: 40px;
    height: 40px;
    border: 3px solid var(--o12);
    border-radius: 50%;
    border-top-color: var(--accent-solid);
    animation: cm-spin 1s linear infinite;
}
</style>
