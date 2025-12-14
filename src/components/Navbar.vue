<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import LanguageSwitcher from './LanguageSwitcher.vue'

const { t } = useI18n()
const isMenuOpen = ref(false)

const navLinks = [
  { name: 'home', path: '/' },
  { name: 'features', path: '/features' },
  { name: 'download', path: '/download' },
  { name: 'about', path: '/about' },
  { name: 'contact', path: '/contact' }
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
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
          <router-link to="/download" class="btn-primary !py-2 !px-6">
            {{ t('hero.cta') }}
          </router-link>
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
        <div class="pt-4 border-t border-white/10 flex items-center gap-4">
          <LanguageSwitcher />
          <router-link
            to="/download"
            class="btn-primary !py-2 !px-4 text-sm"
            @click="isMenuOpen = false"
          >
            {{ t('hero.cta') }}
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>
