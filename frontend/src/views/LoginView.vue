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
import { nextTick, ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '@/services/auth'
import { resolveLandingRoute } from '@/router/landing'
import { useEnterpriseFeatures } from '@/composables/useEnterpriseFeatures'
import { useForgotPassword } from '@/composables/useForgotPassword'
import LegalLinks from '@/components/common/LegalLinks.vue'
import { apiPath, getApiUrl } from '@/config/api'
import api from '@/services/api'
import type { AxiosError } from 'axios'
interface ErrorResponse {
    detail: string
}

const router = useRouter()
const { loadModule } = useEnterpriseFeatures()

const trackLogin = async (method: string) => {
  const mod = await loadModule('/src/modules/enterprise/utils/analytics.ts') as any
  mod?.trackLogin?.(method)
}
const email = ref('')
const password = ref('')
const error = ref('')
const isLoading = ref(false)
const forgotPasswordLink = ref<HTMLAnchorElement | null>(null)
const recoveryHeading = ref<HTMLHeadingElement | null>(null)

// Password recovery is a core capability, not an enterprise add-on. It used to
// be initialised only when the enterprise module was present — and since that
// module is a private submodule absent from this deployment, the composable was
// never constructed, the link never rendered, and a locked-out customer had no
// self-serve way back into their account. The backing endpoints now ship in the
// open-source API, so this loads unconditionally and the ?? fallbacks that
// stood in for the missing module are gone with it.
const showPasswordRecovery = ref(false)
const {
    isLoading: isForgotPasswordLoading,
    error: forgotPasswordError,
    success: forgotPasswordSuccess,
    currentStep: forgotPasswordStep,
    email: forgotPasswordEmail,
    otp: forgotPasswordOtp,
    newPassword,
    confirmPassword,
    passwordValidation,
    requestPasswordReset,
    verifyAndResetPassword,
    resetForm: resetForgotPasswordForm,
    goBackToEmailStep,
} = useForgotPassword()

// One ordered candidate list, shared with '/', the catch-all and the 403 page.
// It used to end at '/403', which is not somewhere to land — and the route was
// not even registered, so the user silently ended up on /ai-agents instead.
const getInitialRoute = () => resolveLandingRoute()

const handleLogin = async (event: Event) => {
    if (isLoading.value) return

    // Some desktop password managers fill the controls without firing input events.
    const data = event.currentTarget instanceof HTMLFormElement ? new FormData(event.currentTarget) : null
    if (data) {
        email.value = String(data.get('email') ?? '').trim()
        password.value = String(data.get('password') ?? '')
    }

    try {
        isLoading.value = true
        error.value = ''
        needsVerification.value = false

        await authService.login(email.value, password.value)

        void trackLogin('email').catch(() => {})

        // Check if this is Shopify flow (new managed installation)
        const urlParams = new URLSearchParams(window.location.search)
        const isShopifyFlow = urlParams.get('shopify_flow') === '1'
        const shopId = urlParams.get('shop_id')
        const returnTo = urlParams.get('return_to')

        if (isShopifyFlow && shopId) {
            console.log('🔗 Shopify flow detected, linking organization')

            try {


                // If return_to is specified, redirect there
                if (returnTo) {
                    console.log('📍 Redirecting to return_to:', returnTo)
                    window.location.href = returnTo
                    return
                }
            } catch (linkError: any) {
                console.error('❌ Failed to link organization:', linkError)
                error.value = linkError.response?.data?.detail || 'Failed to link organization'
                isLoading.value = false
                return
            }
        }
        
        // Check if this is an OLD embedded Shopify login (opened in popup) - for backward compatibility
        const isEmbedded = router.currentRoute.value.query.embedded === 'true'
        const legacyShopId = router.currentRoute.value.query.shop_id as string
        
        if (isEmbedded && legacyShopId && window.opener) {
            // This is a popup for Shopify embedded app (old flow)
            console.log('Login successful in popup, notifying parent window')
            
            // Show success state
            isLoading.value = true
            error.value = ''
            
            // Notify the parent window of successful login
            if (window.opener && !window.opener.closed) {
                window.opener.postMessage(
                    { type: 'login_success', shop_id: legacyShopId },
                    window.location.origin
                )
                
                // Close the popup after a brief delay to ensure message is sent
                setTimeout(() => {
                    window.close()
                }, 300)
            } else {
                // If opener is gone, just close the window
                setTimeout(() => {
                    window.close()
                }, 300)
            }
            
            return
        }
       
        // Check for Shopify flow (new simplified flow)
        if (router.currentRoute.value.query.shopify_flow === '1') {
            const shop = router.currentRoute.value.query.shop as string
            const shopId = router.currentRoute.value.query.shop_id as string
            const host = router.currentRoute.value.query.host as string
            const returnTo = router.currentRoute.value.query.return_to as string

            // Redirect to auth complete page
            const query: any = { shop, shop_id: shopId, host }
            if (returnTo) {
                query.return_to = returnTo
            }

            await router.push({
                path: '/shopify/auth-complete',
                query
            })
            return
        }
       
        // Check if there's a Shopify redirect pending in localStorage (legacy flow)
        const shopifyRedirectData = localStorage.getItem('shopifyRedirect')
        if (shopifyRedirectData) {
            try {
                const redirectInfo = JSON.parse(shopifyRedirectData)
                // Clear the stored redirect
                localStorage.removeItem('shopifyRedirect')
                
                // Build the full URL with all query parameters
                const queryParams = new URLSearchParams()
                for (const [key, value] of Object.entries(redirectInfo)) {
                    queryParams.append(key, value as string)
                }
                
                // Redirect to the backend Shopify auth endpoint
                window.location.href = apiPath(`/shopify/auth?${queryParams.toString()}`)
                return // Don't do the normal navigation
            } catch (e) {
                console.error('Failed to parse shopifyRedirect data:', e)
                // Clear invalid data
                localStorage.removeItem('shopifyRedirect')
            }
        }

        // Check for redirect query parameter (internal frontend route)
        const redirectPath = router.currentRoute.value.query.redirect as string
        if (redirectPath) {
            // If it's an internal route (starts with /), use router.push
            if (redirectPath.startsWith('/')) {
                await router.push(redirectPath)
                return
            }
            // Otherwise treat as API redirect (legacy behavior)
            window.location.href = `${getApiUrl()}${redirectPath}`
            return
        }

        // Determine initial route based on permissions
        const initialRoute = getInitialRoute()
        await router.push(initialRoute)

    } catch (err) {
        const axiosError = err as AxiosError<ErrorResponse>
        error.value = axiosError.code === 'ECONNABORTED' || axiosError.code === 'ETIMEDOUT'
            ? 'Sign-in took too long. Please try again.'
            : axiosError.response?.data?.detail || 'Sign-in failed. Please try again.'
        // 403 here means the password was correct but the address is unverified
        // — the one failure the user can fix from this screen, so offer the
        // resend inline instead of leaving them re-reading a dead error.
        needsVerification.value = axiosError.response?.status === 403
        // Axios errors can include submitted form data; log only diagnostic codes.
        console.warn('Sign-in failed:', axiosError.response?.status ?? axiosError.code ?? 'unknown')
    } finally {
        isLoading.value = false
    }
}

const needsVerification = ref(false)
const resendState = ref<'idle' | 'sending' | 'sent'>('idle')

const resendVerification = async () => {
    resendState.value = 'sending'
    try {
        await api.post('/auth/resend-verification', { email: email.value })
    } catch {
        // The endpoint answers identically for known and unknown addresses, so
        // there is no failure worth reporting differently — showing "sent"
        // regardless is what keeps it from being an account-existence oracle.
    }
    resendState.value = 'sent'
}

const navigateToSignup = () => {
    // Preserve embedded, shop_id, return_to, redirect query params if present
    const isEmbedded = router.currentRoute.value.query.embedded
    const shopId = router.currentRoute.value.query.shop_id
    const returnTo = router.currentRoute.value.query.return_to
    const shopifyFlow = router.currentRoute.value.query.shopify_flow
    const redirect = router.currentRoute.value.query.redirect

    const query: any = {}

    if (isEmbedded) query.embedded = isEmbedded
    if (shopId) query.shop_id = shopId
    if (returnTo) query.return_to = returnTo
    if (shopifyFlow) query.shopify_flow = shopifyFlow
    if (redirect) query.redirect = redirect

    if (Object.keys(query).length > 0) {
        console.log('Navigating to signup with params:', query)
        router.push({
            path: '/signup',
            query
        })
    } else {
        router.push('/signup')
    }
}

const openPasswordRecovery = async () => {
    resetForgotPasswordForm()
    showPasswordRecovery.value = true
    await nextTick()
    recoveryHeading.value?.focus()
}

const closePasswordRecovery = async () => {
    showPasswordRecovery.value = false
    resetForgotPasswordForm()
    await nextTick()
    forgotPasswordLink.value?.focus()
}

const handleRequestPasswordReset = async () => {
    if (await requestPasswordReset()) {
        await nextTick()
        recoveryHeading.value?.focus()
    }
}

const handleVerifyAndResetPassword = async () => {
    const success = await verifyAndResetPassword()
    if (success) {
        const resetEmail = forgotPasswordEmail.value
        setTimeout(() => {
            if (!showPasswordRecovery.value || !forgotPasswordSuccess.value) return
            email.value = resetEmail
            void closePasswordRecovery()
        }, 2000)
    }
}
</script>

<template>
    <div class="auth-page">
        <main class="auth-shell">
            <header class="auth-masthead">
                <router-link to="/" class="auth-logo" aria-label="Scalemiq mini home">
                    <ScalemiqLogo tone="dark" />
                </router-link>
            </header>
            <div class="form-panel">
                <template v-if="!showPasswordRecovery">
                    <h1 class="auth-title">Welcome back</h1>
                    <p class="auth-sub">Use your work email to sign in.</p>

                    <form @submit.prevent="handleLogin" class="auth-form">
                        <div class="field">
                            <label for="email">Email</label>
                            <input id="email" name="email" v-model="email" type="email" required placeholder="you@company.com" autocomplete="email" />
                        </div>

                        <div class="field">
                            <label for="password">Password</label>
                            <input id="password" name="password" v-model="password" type="password" required placeholder="••••••••" autocomplete="current-password" />
                        </div>

                        <div v-if="error" class="auth-error" role="alert">
                            {{ error }}
                            <button v-if="needsVerification && resendState !== 'sent'" type="button"
                                    class="inline-action" :disabled="resendState === 'sending'"
                                    @click="resendVerification">
                                {{ resendState === 'sending' ? 'Sending…' : 'Resend verification email' }}
                            </button>
                            <span v-else-if="needsVerification" class="inline-done">
                                Sent — check your inbox.
                            </span>
                        </div>

                        <button type="submit" class="auth-submit" :disabled="isLoading">
                            <span v-if="isLoading">{{ router.currentRoute.value.query.embedded === 'true' ? 'Connecting…' : 'Signing in…' }}</span>
                            <span v-else>Sign In</span>
                        </button>
                        <a ref="forgotPasswordLink" href="#" @click.prevent="openPasswordRecovery" class="forgot-link">Forgot password?</a>

                        <!-- Shown unconditionally: signup is a core capability here, not
                             an enterprise add-on. Gated on hasEnterpriseModule, this was
                             invisible on a community build, leaving new customers with no
                             route to create a workspace. -->
                        <p class="signup-prompt">
                            Don't have an account?
                            <a href="#" @click.prevent="navigateToSignup" class="signup-link">Sign up</a>
                        </p>
                    </form>
                </template>
                <section v-else class="password-recovery" aria-labelledby="recovery-heading">
                    <div class="recovery-header">
                        <h1 id="recovery-heading" ref="recoveryHeading" class="auth-title" tabindex="-1">{{ forgotPasswordStep === 1 ? 'Reset Password' : 'Verify & Reset' }}</h1>
                        <button type="button" class="close-btn" @click="closePasswordRecovery" aria-label="Back to sign in">×</button>
                    </div>
                    <div class="recovery-body">
                        <!-- Step 1: Request OTP -->
                        <div v-if="forgotPasswordStep === 1" class="forgot-password-step">
                            <p class="step-description">Enter your email address and we'll send you a verification code to reset your password.</p>

                            <div class="form-group">
                                <label for="forgot-email">Email Address</label>
                                <div class="input-wrapper">
                                    <input
                                        id="forgot-email"
                                        autocomplete="email"
                                        v-model="forgotPasswordEmail"
                                        type="email"
                                        required
                                        placeholder="Enter your email"
                                        :disabled="isForgotPasswordLoading"
                                    />
                                </div>
                            </div>

                            <div v-if="forgotPasswordError" class="error-message" role="alert">
                                {{ forgotPasswordError }}
                            </div>

                            <div v-if="forgotPasswordSuccess" class="success-message" role="status">
                                {{ forgotPasswordSuccess }}
                            </div>

                            <button
                                class="modal-submit-btn"
                                @click="handleRequestPasswordReset"
                                :disabled="isForgotPasswordLoading || !forgotPasswordEmail"
                            >
                                {{ isForgotPasswordLoading ? 'Sending...' : 'Send Verification Code' }}
                            </button>
                        </div>

                        <!-- Step 2: Verify OTP and Reset Password -->
                        <div v-if="forgotPasswordStep === 2" class="forgot-password-step">
                            <p class="step-description">Enter the verification code sent to your email and your new password.</p>

                            <div class="form-group">
                                <label for="forgot-otp">Verification Code</label>
                                <div class="input-wrapper">
                                    <input
                                        id="forgot-otp"
                                        autocomplete="one-time-code"
                                        inputmode="numeric"
                                        v-model="forgotPasswordOtp"
                                        type="text"
                                        required
                                        placeholder="Enter 6-digit code"
                                        maxlength="6"
                                        :disabled="isForgotPasswordLoading"
                                    />
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="new-password">New Password</label>
                                <div class="input-wrapper">
                                    <input
                                        id="new-password"
                                        autocomplete="new-password"
                                        v-model="newPassword"
                                        type="password"
                                        required
                                        placeholder="Enter new password"
                                        :disabled="isForgotPasswordLoading"
                                    />
                                </div>
                                <div class="password-requirements">
                                    <p class="requirements-title">Password must include:</p>
                                    <ul>
                                        <li :class="{ valid: passwordValidation.hasMinLength }">At least 8 characters</li>
                                        <li :class="{ valid: passwordValidation.hasUpperCase }">Contains an uppercase letter</li>
                                        <li :class="{ valid: passwordValidation.hasLowerCase }">Contains a lowercase letter</li>
                                        <li :class="{ valid: passwordValidation.hasNumber }">Contains a number</li>
                                        <li :class="{ valid: passwordValidation.hasSpecialChar }">Contains a special character (!@#$%^&*)</li>
                                    </ul>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="confirm-password">Confirm Password</label>
                                <div class="input-wrapper">
                                    <input
                                        id="confirm-password"
                                        autocomplete="new-password"
                                        v-model="confirmPassword"
                                        type="password"
                                        required
                                        placeholder="Confirm new password"
                                        :disabled="isForgotPasswordLoading"
                                    />
                                </div>
                            </div>

                            <div v-if="forgotPasswordError" class="error-message" role="alert">
                                {{ forgotPasswordError }}
                            </div>

                            <div v-if="forgotPasswordSuccess" class="success-message" role="status">
                                {{ forgotPasswordSuccess }}
                            </div>

                            <div class="modal-actions">
                                <button
                                    class="modal-back-btn"
                                    @click="goBackToEmailStep"
                                    :disabled="isForgotPasswordLoading"
                                >
                                    Back
                                </button>
                                <button
                                    class="modal-submit-btn"
                                    @click="handleVerifyAndResetPassword"
                                    :disabled="isForgotPasswordLoading || !forgotPasswordOtp || !newPassword || !confirmPassword"
                                >
                                    {{ isForgotPasswordLoading ? 'Resetting...' : 'Reset Password' }}
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <LegalLinks />
        </main>
        <div class="auth-visual" aria-hidden="true"></div>
    </div>
</template>

<style scoped src="./ScalemiqAuth.css"></style>

<style scoped>
.forgot-link {
    align-self: flex-end;
    margin-top: 2px;
    font-size: 13px;
    color: var(--accent-ink);
    text-decoration: none;
}
.forgot-link:hover { text-decoration: underline; }

.auth-error {
    color: var(--c-coral);
    background: color-mix(in srgb, var(--c-coral) 10%, transparent);
    border: 1px solid color-mix(in srgb, var(--c-coral) 20%, transparent);
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 13.5px;
}

/* Recovery action offered inside the error block it relates to */
.inline-action {
    display: block;
    margin-top: 8px;
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    font-weight: 600;
    color: var(--c-coral);
    text-decoration: underline;
    cursor: pointer;
}
.inline-action:disabled { opacity: 0.6; cursor: not-allowed; }

.inline-done {
    display: block;
    margin-top: 8px;
    font-weight: 600;
    opacity: 0.85;
}


.recovery-header {
    display: grid;
    grid-template-columns: 32px minmax(0, 1fr) 32px;
    align-items: start;
    gap: 8px;
}
.recovery-header .auth-title { grid-column: 2; }
.recovery-header .close-btn { grid-column: 3; }

.close-btn {
    background: none;
    border: 1px solid var(--o12);
    border-radius: 8px;
    font-size: 1.5rem;
    color: var(--muted2);
    cursor: pointer;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: 0.18s;
}

.close-btn:hover {
    background: var(--o06);
    color: var(--text);
}

.recovery-body { margin-top: 1.25rem; }

.forgot-password-step {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.step-description {
    color: var(--muted);
    margin: 0;
    line-height: 1.5;
    font-size: 14px;
}

.success-message {
    color: #0f9d6e;
    text-align: center;
    padding: 0.75rem;
    background: rgba(15,157,110,.1);
    border-radius: 10px;
    font-size: 0.875rem;
    margin: 0;
}

/* Password requirements styling matching signup */
.password-requirements {
    margin-top: 0.5rem;
}

.password-requirements .requirements-title {
    margin: 0 0 0.25rem 0;
    font-size: 0.75rem;
    color: var(--muted2);
}

.password-requirements ul {
    margin: 0;
    padding-left: 1rem;
}

.password-requirements li {
    font-size: 0.8125rem;
    color: var(--muted);
    margin: 0.125rem 0;
}

.password-requirements li.valid {
    color: var(--success-color, #10b981);
}

/* Password reset form fields */
.form-group { margin-bottom: 0; }

.form-group label {
    display: block;
    margin-bottom: 9px;
    font-size: 13.5px;
    font-weight: 500;
    color: var(--text3);
}

.input-wrapper input {
    width: 100%;
    padding: 13px 15px;
    background: var(--o04);
    border: 1px solid var(--o12);
    border-radius: 12px;
    color: var(--text);
    font-family: var(--font-sans);
    font-size: 14px;
    transition: border-color 0.18s, box-shadow 0.18s;
}

.input-wrapper input::placeholder { color: var(--faint); }
.input-wrapper input:focus {
    outline: none;
    border-color: var(--accent-ink);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent-ink) 15%, transparent);
}
.input-wrapper input:disabled { opacity: 0.5; cursor: not-allowed; }

.error-message {
    color: var(--c-coral);
    background: color-mix(in srgb, var(--c-coral) 10%, transparent);
    border: 1px solid color-mix(in srgb, var(--c-coral) 20%, transparent);
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 13.5px;
}

.modal-actions {
    display: flex;
    gap: 1rem;
    margin-top: 1rem;
}

.modal-back-btn {
    flex: 1;
    padding: 13px;
    background: var(--o06);
    color: var(--text3);
    border: 1px solid var(--o12);
    border-radius: 12px;
    font-family: var(--font-sans);
    font-weight: 600;
    font-size: 15px;
    cursor: pointer;
    transition: 0.18s;
}

.modal-back-btn:hover:not(:disabled) {
    background: var(--o10);
    color: var(--text);
}

.modal-back-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.recovery-header .close-btn:focus-visible {
    outline: 2px solid var(--accent-ink);
    outline-offset: 3px;
}
</style>
