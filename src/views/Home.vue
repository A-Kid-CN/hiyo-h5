<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const features = [
  {
    key: 'random_chat',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z'
  },
  {
    key: 'video_call',
    icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z'
  },
  {
    key: 'privacy',
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
  },
  {
    key: 'translate',
    icon: 'M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129'
  }
]

const stats = [
  { key: 'users', value: '5M+' },
  { key: 'countries', value: '15+' },
  { key: 'messages', value: '50M+' },
  { key: 'rating', value: '4.8' }
]
</script>

<template>
  <div class="overflow-hidden">
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center pt-16">
      <!-- Background Effects -->
      <div class="absolute inset-0 overflow-hidden">
        <!-- Gradient Orbs -->
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-pink/30 rounded-full blur-[128px] animate-pulse"></div>
        <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-purple/30 rounded-full blur-[128px] animate-pulse" style="animation-delay: 1s;"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-violet/20 rounded-full blur-[200px]"></div>

        <!-- Grid Pattern -->
        <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <!-- Badge -->
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
          <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span class="text-sm text-gray-300">{{ t('hero.subtitle') }}</span>
        </div>

        <!-- Main Title -->
        <h1 class="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6">
          <span class="gradient-text">{{ t('hero.title') }}</span>
        </h1>

        <!-- Subtitle -->
        <p class="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 text-balance">
          {{ t('hero.description') }}
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <router-link to="/download" class="btn-primary text-lg">
            {{ t('hero.cta') }}
          </router-link>
          <router-link to="/features" class="btn-secondary text-lg">
            {{ t('hero.secondary_cta') }}
          </router-link>
        </div>

        <!-- App Preview Mock -->
        <div class="mt-16 relative">
          <div class="relative mx-auto w-64 h-[500px] rounded-[3rem] bg-gradient-to-b from-dark-card to-dark border-4 border-white/10 shadow-2xl glow overflow-hidden">
            <!-- Phone Notch -->
            <div class="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-dark rounded-b-2xl"></div>

            <!-- App Content Mock -->
            <div class="absolute inset-4 top-8 rounded-2xl bg-gradient-to-br from-primary-pink/20 via-primary-purple/20 to-primary-violet/20 flex flex-col items-center justify-center">
              <div class="w-20 h-20 rounded-full bg-gradient-primary animate-pulse-glow mb-4"></div>
              <div class="w-32 h-3 bg-white/20 rounded mb-2"></div>
              <div class="w-24 h-3 bg-white/10 rounded mb-6"></div>
              <div class="flex gap-3">
                <div class="w-12 h-12 rounded-full bg-red-500/50 flex items-center justify-center">
                  <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <div class="w-12 h-12 rounded-full bg-green-500/50 flex items-center justify-center">
                  <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <!-- Floating Elements -->
          <div class="absolute top-20 left-10 md:left-20 w-16 h-16 rounded-2xl bg-gradient-primary animate-float opacity-60"></div>
          <div class="absolute bottom-20 right-10 md:right-20 w-12 h-12 rounded-full bg-primary-pink animate-float opacity-60" style="animation-delay: 2s;"></div>
          <div class="absolute top-40 right-20 md:right-32 w-8 h-8 rounded-lg bg-primary-violet animate-float opacity-40" style="animation-delay: 1s;"></div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg class="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-20 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div
            v-for="stat in stats"
            :key="stat.key"
            class="text-center"
          >
            <div class="text-4xl md:text-5xl font-bold gradient-text mb-2">{{ stat.value }}</div>
            <div class="text-gray-400">{{ t(`stats.${stat.key}`) }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Preview Section -->
    <section class="py-20 relative">
      <div class="absolute inset-0 bg-gradient-radial opacity-30"></div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">{{ t('features.title') }}</h2>
          <p class="text-gray-400 text-lg">{{ t('features.subtitle') }}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="feature in features"
            :key="feature.key"
            class="card group hover:glow"
          >
            <div class="w-14 h-14 rounded-xl bg-gradient-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-primary-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="feature.icon" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">{{ t(`features.${feature.key}.title`) }}</h3>
            <p class="text-gray-400">{{ t(`features.${feature.key}.description`) }}</p>
          </div>
        </div>

        <div class="text-center mt-12">
          <router-link to="/features" class="btn-secondary">
            {{ t('hero.secondary_cta') }}
          </router-link>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 relative">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative rounded-3xl bg-gradient-primary p-[1px] overflow-hidden">
          <div class="bg-dark-card rounded-3xl p-8 md:p-12 text-center">
            <h2 class="text-3xl md:text-4xl font-bold mb-4">{{ t('cta.title') }}</h2>
            <p class="text-gray-400 text-lg mb-8 max-w-xl mx-auto">{{ t('cta.description') }}</p>
            <router-link to="/download" class="btn-primary text-lg">
              {{ t('cta.button') }}
            </router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
