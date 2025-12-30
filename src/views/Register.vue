<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { authApi } from '@/api'

const { t } = useI18n()
const router = useRouter()

const form = ref({
  email: '',
  username: '',
  password: '',
  confirmPassword: '',
  code: ''
})

const isSubmitting = ref(false)
const isSendingCode = ref(false)
const countdown = ref(0)
const errorMessage = ref('')
const successMessage = ref('')

// 密码强度检查
const passwordStrength = computed(() => {
  const pwd = form.value.password
  if (!pwd) return { level: 0, text: '' }

  let score = 0
  if (pwd.length >= 8) score++
  if (/[a-z]/.test(pwd)) score++
  if (/[A-Z]/.test(pwd)) score++
  if (/[0-9]/.test(pwd)) score++

  if (score <= 1) return { level: 1, text: t('auth.register.passwordWeak'), color: 'bg-red-500' }
  if (score <= 2) return { level: 2, text: t('auth.register.passwordMedium'), color: 'bg-yellow-500' }
  if (score <= 3) return { level: 3, text: t('auth.register.passwordGood'), color: 'bg-blue-500' }
  return { level: 4, text: t('auth.register.passwordStrong'), color: 'bg-green-500' }
})

// 发送验证码
const sendCode = async () => {
  if (!form.value.email) {
    errorMessage.value = t('auth.register.emailRequired')
    return
  }

  errorMessage.value = ''
  isSendingCode.value = true

  try {
    await authApi.sendCode(form.value.email)
    successMessage.value = t('auth.register.codeSent')

    // 开始倒计时
    countdown.value = 60
    const timer = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(timer)
      }
    }, 1000)
  } catch (error) {
    errorMessage.value = error.message || t('auth.register.sendCodeError')
  } finally {
    isSendingCode.value = false
  }
}

// 提交注册
const handleSubmit = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  // 验证密码匹配
  if (form.value.password !== form.value.confirmPassword) {
    errorMessage.value = t('auth.register.passwordMismatch')
    return
  }

  // 验证密码强度
  if (passwordStrength.value.level < 3) {
    errorMessage.value = t('auth.register.passwordRequirement')
    return
  }

  isSubmitting.value = true

  try {
    await authApi.register({
      email: form.value.email,
      username: form.value.username,
      password: form.value.password,
      code: form.value.code
    })

    // 注册成功，跳转到登录页
    router.push('/login?registered=true')
  } catch (error) {
    errorMessage.value = error.message || t('auth.register.error')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="min-h-screen pt-24 pb-20 flex items-center justify-center">
    <!-- Background -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-purple/20 rounded-full blur-[200px]"></div>
    </div>

    <div class="relative z-10 w-full max-w-md mx-auto px-4">
      <div class="card">
        <!-- Header -->
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold mb-2">
            <span class="gradient-text">{{ t('auth.register.title') }}</span>
          </h1>
          <p class="text-gray-400">{{ t('auth.register.subtitle') }}</p>
        </div>

        <!-- Error Message -->
        <div v-if="errorMessage" class="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
          {{ errorMessage }}
        </div>

        <!-- Success Message -->
        <div v-if="successMessage" class="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 text-sm">
          {{ successMessage }}
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-5">
          <!-- Email -->
          <div>
            <label class="block text-sm font-medium mb-2">{{ t('auth.email') }}</label>
            <input
              v-model="form.email"
              type="email"
              required
              class="w-full px-4 py-3 bg-dark-lighter border border-white/10 rounded-xl focus:border-primary-purple focus:outline-none transition-colors"
              :placeholder="t('auth.emailPlaceholder')"
            />
          </div>

          <!-- Username -->
          <div>
            <label class="block text-sm font-medium mb-2">{{ t('auth.username') }}</label>
            <input
              v-model="form.username"
              type="text"
              required
              class="w-full px-4 py-3 bg-dark-lighter border border-white/10 rounded-xl focus:border-primary-purple focus:outline-none transition-colors"
              :placeholder="t('auth.usernamePlaceholder')"
            />
          </div>

          <!-- Password -->
          <div>
            <label class="block text-sm font-medium mb-2">{{ t('auth.password') }}</label>
            <input
              v-model="form.password"
              type="password"
              required
              class="w-full px-4 py-3 bg-dark-lighter border border-white/10 rounded-xl focus:border-primary-purple focus:outline-none transition-colors"
              :placeholder="t('auth.passwordPlaceholder')"
            />
            <!-- Password Strength -->
            <div v-if="form.password" class="mt-2">
              <div class="flex items-center gap-2">
                <div class="flex-1 h-1.5 bg-dark-lighter rounded-full overflow-hidden">
                  <div
                    class="h-full transition-all duration-300"
                    :class="passwordStrength.color"
                    :style="{ width: `${passwordStrength.level * 25}%` }"
                  ></div>
                </div>
                <span class="text-xs" :class="passwordStrength.color.replace('bg-', 'text-')">
                  {{ passwordStrength.text }}
                </span>
              </div>
              <p class="text-xs text-gray-500 mt-1">{{ t('auth.register.passwordHint') }}</p>
            </div>
          </div>

          <!-- Confirm Password -->
          <div>
            <label class="block text-sm font-medium mb-2">{{ t('auth.confirmPassword') }}</label>
            <input
              v-model="form.confirmPassword"
              type="password"
              required
              class="w-full px-4 py-3 bg-dark-lighter border border-white/10 rounded-xl focus:border-primary-purple focus:outline-none transition-colors"
              :placeholder="t('auth.confirmPasswordPlaceholder')"
            />
          </div>

          <!-- Verification Code -->
          <div>
            <label class="block text-sm font-medium mb-2">{{ t('auth.verificationCode') }}</label>
            <div class="flex gap-3">
              <input
                v-model="form.code"
                type="text"
                required
                maxlength="6"
                class="flex-1 px-4 py-3 bg-dark-lighter border border-white/10 rounded-xl focus:border-primary-purple focus:outline-none transition-colors"
                :placeholder="t('auth.codePlaceholder')"
              />
              <button
                type="button"
                @click="sendCode"
                :disabled="isSendingCode || countdown > 0"
                class="px-4 py-3 bg-primary-purple/20 text-primary-purple rounded-xl hover:bg-primary-purple/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {{ countdown > 0 ? `${countdown}s` : t('auth.sendCode') }}
              </button>
            </div>
          </div>

          <button
            type="submit"
            :disabled="isSubmitting"
            class="btn-primary w-full flex items-center justify-center gap-2"
          >
            <svg v-if="isSubmitting" class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {{ isSubmitting ? t('auth.register.submitting') : t('auth.register.submit') }}
          </button>
        </form>

        <!-- Divider -->
        <div class="flex items-center my-8">
          <div class="flex-1 border-t border-white/10"></div>
          <span class="px-4 text-gray-500 text-sm">{{ t('auth.or') }}</span>
          <div class="flex-1 border-t border-white/10"></div>
        </div>

        <!-- Login Link -->
        <p class="text-center text-gray-400">
          {{ t('auth.register.hasAccount') }}
          <router-link to="/login" class="text-primary-pink hover:text-primary-purple transition-colors font-medium">
            {{ t('auth.register.loginNow') }}
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>
