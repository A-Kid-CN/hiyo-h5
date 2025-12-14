<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const features = [
  {
    key: 'random_chat',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
    color: 'from-pink-500 to-rose-500'
  },
  {
    key: 'video_call',
    icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    key: 'privacy',
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    key: 'translate',
    icon: 'M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129',
    color: 'from-amber-500 to-orange-500'
  }
]

const additionalFeatures = [
  {
    title: 'Smart Filters',
    description: 'Filter by age, interests, and location to find your perfect match.',
    icon: 'M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z'
  },
  {
    title: 'Gift System',
    description: 'Send virtual gifts to show appreciation and stand out.',
    icon: 'M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7'
  },
  {
    title: 'Profile Verification',
    description: 'Verified profiles ensure you chat with real people.',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
  },
  {
    title: 'Stories',
    description: 'Share your moments and discover others through stories.',
    icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
  },
  {
    title: 'Friend List',
    description: 'Save your favorite connections and chat anytime.',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z'
  },
  {
    title: 'Notifications',
    description: 'Never miss a message with smart push notifications.',
    icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9'
  }
]
</script>

<template>
  <div class="pt-24 pb-20">
    <!-- Hero -->
    <section class="relative py-20">
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-0 left-1/4 w-96 h-96 bg-primary-purple/20 rounded-full blur-[128px]"></div>
        <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-pink/20 rounded-full blur-[128px]"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          <span class="gradient-text">{{ t('features.title') }}</span>
        </h1>
        <p class="text-xl text-gray-400 max-w-2xl mx-auto">
          {{ t('features.subtitle') }}
        </p>
      </div>
    </section>

    <!-- Main Features -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="space-y-24">
          <div
            v-for="(feature, index) in features"
            :key="feature.key"
            class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            :class="{ 'lg:flex-row-reverse': index % 2 === 1 }"
          >
            <div :class="{ 'lg:order-2': index % 2 === 1 }">
              <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4">
                <span class="w-2 h-2 rounded-full" :class="`bg-gradient-to-r ${feature.color}`"></span>
                <span class="text-sm text-gray-300">Feature {{ index + 1 }}</span>
              </div>
              <h2 class="text-3xl md:text-4xl font-bold mb-4">{{ t(`features.${feature.key}.title`) }}</h2>
              <p class="text-lg text-gray-400 leading-relaxed">
                {{ t(`features.${feature.key}.description`) }}
              </p>
            </div>

            <div :class="{ 'lg:order-1': index % 2 === 1 }">
              <div class="relative">
                <div :class="`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-20 blur-3xl rounded-full`"></div>
                <div class="relative bg-dark-card border border-white/10 rounded-3xl p-12 flex items-center justify-center aspect-square max-w-md mx-auto">
                  <svg class="w-32 h-32 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" :d="feature.icon" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Additional Features Grid -->
    <section class="py-20 bg-dark-lighter">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">And Much More</h2>
          <p class="text-gray-400 text-lg">Discover all the features that make Hiyo special</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="feature in additionalFeatures"
            :key="feature.title"
            class="card group"
          >
            <div class="w-12 h-12 rounded-xl bg-gradient-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg class="w-6 h-6 text-primary-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="feature.icon" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold mb-2">{{ feature.title }}</h3>
            <p class="text-gray-400 text-sm">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">{{ t('cta.title') }}</h2>
        <p class="text-gray-400 text-lg mb-8">{{ t('cta.description') }}</p>
        <router-link to="/download" class="btn-primary text-lg">
          {{ t('hero.cta') }}
        </router-link>
      </div>
    </section>
  </div>
</template>
