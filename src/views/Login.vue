<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { authApi } from '@/api'

const { t } = useI18n()
const router = useRouter()

const form = ref({
  email: '',
  password: ''
})

const isSubmitting = ref(false)
const errorMessage = ref('')

const handleSubmit = async () => {
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    const response = await authApi.login(form.value.email, form.value.password)

    // 保存 token 和用户信息
    localStorage.setItem('token', response.token)
    localStorage.setItem('user', JSON.stringify({
      id: response.id,
      accountId: response.account_id,
      email: response.email,
      avatarUrl: response.avatar_url
    }))

    // 跳转到首页
    router.push('/')
  } catch (error) {
    errorMessage.value = error.message || t('auth.login.error')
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
            <span class="gradient-text">{{ t('auth.login.title') }}</span>
          </h1>
          <p class="text-gray-400">{{ t('auth.login.subtitle') }}</p>
        </div>

        <!-- Error Message -->
        <div v-if="errorMessage" class="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
          {{ errorMessage }}
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-6">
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

          <div>
            <label class="block text-sm font-medium mb-2">{{ t('auth.password') }}</label>
            <input
              v-model="form.password"
              type="password"
              required
              class="w-full px-4 py-3 bg-dark-lighter border border-white/10 rounded-xl focus:border-primary-purple focus:outline-none transition-colors"
              :placeholder="t('auth.passwordPlaceholder')"
            />
          </div>

          <div class="flex items-center justify-between text-sm">
            <label class="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" class="w-4 h-4 rounded border-white/20 bg-dark-lighter text-primary-purple focus:ring-primary-purple" />
              <span class="text-gray-400">{{ t('auth.login.rememberMe') }}</span>
            </label>
            <router-link to="/forgot-password" class="text-primary-pink hover:text-primary-purple transition-colors">
              {{ t('auth.login.forgotPassword') }}
            </router-link>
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
            {{ isSubmitting ? t('auth.login.submitting') : t('auth.login.submit') }}
          </button>
        </form>

        <!-- Divider -->
        <div class="flex items-center my-8">
          <div class="flex-1 border-t border-white/10"></div>
          <span class="px-4 text-gray-500 text-sm">{{ t('auth.or') }}</span>
          <div class="flex-1 border-t border-white/10"></div>
        </div>

        <!-- Register Link -->
        <p class="text-center text-gray-400">
          {{ t('auth.login.noAccount') }}
          <router-link to="/register" class="text-primary-pink hover:text-primary-purple transition-colors font-medium">
            {{ t('auth.login.registerNow') }}
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>
