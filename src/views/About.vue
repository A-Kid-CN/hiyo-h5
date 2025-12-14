<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const values = [
  {
    key: 'safety',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    color: 'from-emerald-500 to-teal-500'
  },
  {
    key: 'diversity',
    icon: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    key: 'innovation',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    color: 'from-amber-500 to-orange-500'
  }
]

const timeline = [
  { year: '2024 Q1', event: 'Hiyo was founded with a vision to connect Southeast Asia' },
  { year: '2024 Q2', event: 'Launched beta version in Thailand and Vietnam' },
  { year: '2024 Q3', event: 'Reached 1 million users milestone' },
  { year: '2024 Q4', event: 'Expanded to 10+ Southeast Asian countries' },
  { year: '2025', event: 'Continuing to grow and innovate' }
]
</script>

<template>
  <div class="pt-24 pb-20">
    <!-- Hero -->
    <section class="relative py-20">
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-purple/20 rounded-full blur-[200px]"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          <span class="gradient-text">{{ t('about.title') }}</span>
        </h1>
        <p class="text-xl text-gray-400 max-w-2xl mx-auto">
          {{ t('about.subtitle') }}
        </p>
      </div>
    </section>

    <!-- Mission -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl md:text-4xl font-bold mb-6">{{ t('about.mission.title') }}</h2>
            <p class="text-lg text-gray-400 leading-relaxed">
              {{ t('about.mission.description') }}
            </p>
          </div>
          <div class="relative">
            <div class="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full"></div>
            <div class="relative bg-dark-card border border-white/10 rounded-3xl p-12 flex items-center justify-center">
              <div class="text-center">
                <div class="w-24 h-24 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                  <span class="text-white font-bold text-3xl">Hi</span>
                </div>
                <p class="text-2xl font-bold gradient-text">Hiyo</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Story -->
    <section class="py-20 bg-dark-lighter">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl mx-auto text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold mb-6">{{ t('about.story.title') }}</h2>
          <p class="text-lg text-gray-400 leading-relaxed">
            {{ t('about.story.description') }}
          </p>
        </div>

        <!-- Timeline -->
        <div class="max-w-2xl mx-auto">
          <div class="relative">
            <!-- Line -->
            <div class="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-primary"></div>

            <!-- Events -->
            <div class="space-y-8">
              <div
                v-for="item in timeline"
                :key="item.year"
                class="relative pl-12"
              >
                <div class="absolute left-0 w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center">
                  <div class="w-3 h-3 rounded-full bg-white"></div>
                </div>
                <div class="card">
                  <div class="text-sm text-primary-pink font-semibold mb-1">{{ item.year }}</div>
                  <p class="text-gray-300">{{ item.event }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">{{ t('about.values.title') }}</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="value in values"
            :key="value.key"
            class="card text-center group"
          >
            <div :class="`w-16 h-16 rounded-2xl bg-gradient-to-r ${value.color} bg-opacity-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`">
              <svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="value.icon" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">{{ t(`about.values.${value.key}`) }}</h3>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">Join Our Journey</h2>
        <p class="text-gray-400 text-lg mb-8">Be part of the Hiyo community and help us connect Southeast Asia</p>
        <router-link to="/download" class="btn-primary text-lg">
          {{ t('hero.cta') }}
        </router-link>
      </div>
    </section>
  </div>
</template>
