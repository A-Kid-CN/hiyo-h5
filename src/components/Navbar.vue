<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import LanguageSwitcher from './LanguageSwitcher.vue'

const { t } = useI18n()
const router = useRouter()

const isMenuOpen = ref(false)
const isUserMenuOpen = ref(false)
const user = ref(null)

const navLinks = [
  { name: 'home', path: '/' },
  { name: 'feed', path: '/feed' },
  { name: 'users', path: '/users' },
  { name: 'premium', path: '/premium' },
  { name: 'features', path: '/features' },
  { name: 'download', path: '/download' },
  { name: 'about', path: '/about' },
  { name: 'contact', path: '/contact' }
]

const isLoggedIn = computed(() => !!user.value)

const checkAuth = () => {
  const token = localStorage.getItem('token')
  const userData = localStorage.getItem('user')
  if (token && userData) {
    try {
      user.value = JSON.parse(userData)
    } catch {
      user.value = null
    }
  } else {
    user.value = null
  }
}

const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  user.value = null
  isUserMenuOpen.value = false
  router.push('/')
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const toggleUserMenu = () => {
  isUserMenuOpen.value = !isUserMenuOpen.value
}

// 监听 storage 事件（其他标签页登录/登出时同步）
onMounted(() => {
  checkAuth()
  window.addEventListener('storage', checkAuth)
})

// 路由变化时检查登录状态
router.afterEach(() => {
  checkAuth()
  isMenuOpen.value = false
  isUserMenuOpen.value = false
})
</script>

<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-lg border-b border-white/5">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-2">
          <div class="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
            <span class="text-white font-bold text-lg">Hi</span>
          </div>
          <span class="text-xl font-bold gradient-text">Hiyo</span>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-8">
          <router-link
            v-for="link in navLinks"
            :key="link.name"
            :to="link.path"
            class="text-gray-300 hover:text-white transition-colors font-medium"
            active-class="text-white !text-primary-pink"
          >
            {{ t(`nav.${link.name}`) }}
          </router-link>
        </div>

        <!-- Actions -->
        <div class="hidden md:flex items-center gap-4">
          <LanguageSwitcher />

          <!-- Not Logged In -->
          <template v-if="!isLoggedIn">
            <router-link to="/login" class="text-gray-300 hover:text-white transition-colors font-medium">
              {{ t('nav.login') }}
            </router-link>
            <router-link to="/register" class="btn-primary !py-2 !px-6">
              {{ t('nav.register') }}
            </router-link>
          </template>

          <!-- Logged In - User Menu -->
          <template v-else>
            <div class="relative">
              <button
                @click="toggleUserMenu"
                class="flex items-center gap-2 p-1 rounded-full hover:bg-white/10 transition-colors"
              >
                <div class="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center overflow-hidden">
                  <img
                    v-if="user.avatarUrl"
                    :src="user.avatarUrl"
                    alt="Avatar"
                    class="w-full h-full object-cover"
                  />
                  <span v-else class="text-white text-sm font-bold">
                    {{ user.email?.[0]?.toUpperCase() || 'U' }}
                  </span>
                </div>
                <svg class="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <!-- Dropdown Menu -->
              <div
                v-show="isUserMenuOpen"
                class="absolute right-0 mt-2 w-48 bg-dark-card border border-white/10 rounded-xl shadow-lg overflow-hidden"
              >
                <div class="px-4 py-3 border-b border-white/10">
                  <p class="text-sm text-white truncate">{{ user.email }}</p>
                  <p class="text-xs text-gray-400">ID: {{ user.accountId }}</p>
                </div>
                <button
                  @click="logout"
                  class="w-full px-4 py-3 text-left text-red-400 hover:bg-white/5 transition-colors flex items-center gap-2"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  {{ t('nav.logout') }}
                </button>
              </div>
            </div>
          </template>
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="toggleMenu"
          class="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              v-if="!isMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div
      v-show="isMenuOpen"
      class="md:hidden bg-dark-lighter border-t border-white/5"
    >
      <div class="px-4 py-4 space-y-3">
        <router-link
          v-for="link in navLinks"
          :key="link.name"
          :to="link.path"
          class="block py-2 text-gray-300 hover:text-white transition-colors"
          @click="isMenuOpen = false"
        >
          {{ t(`nav.${link.name}`) }}
        </router-link>

        <div class="pt-4 border-t border-white/10">
          <!-- Not Logged In -->
          <template v-if="!isLoggedIn">
            <div class="flex items-center gap-3">
              <LanguageSwitcher />
              <router-link
                to="/login"
                class="flex-1 py-2 text-center text-gray-300 hover:text-white border border-white/20 rounded-xl"
                @click="isMenuOpen = false"
              >
                {{ t('nav.login') }}
              </router-link>
              <router-link
                to="/register"
                class="flex-1 btn-primary !py-2 text-center"
                @click="isMenuOpen = false"
              >
                {{ t('nav.register') }}
              </router-link>
            </div>
          </template>

          <!-- Logged In -->
          <template v-else>
            <div class="flex items-center gap-3 mb-4">
              <div class="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center overflow-hidden">
                <img
                  v-if="user.avatarUrl"
                  :src="user.avatarUrl"
                  alt="Avatar"
                  class="w-full h-full object-cover"
                />
                <span v-else class="text-white font-bold">
                  {{ user.email?.[0]?.toUpperCase() || 'U' }}
                </span>
              </div>
              <div class="flex-1">
                <p class="text-white text-sm truncate">{{ user.email }}</p>
                <p class="text-xs text-gray-400">ID: {{ user.accountId }}</p>
              </div>
              <LanguageSwitcher />
            </div>
            <button
              @click="logout"
              class="w-full py-2 text-center text-red-400 border border-red-400/30 rounded-xl hover:bg-red-400/10 transition-colors"
            >
              {{ t('nav.logout') }}
            </button>
          </template>
        </div>
      </div>
    </div>
  </nav>
</template>
