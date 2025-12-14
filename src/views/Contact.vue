<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const isSubmitted = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))
  isSubmitting.value = false
  isSubmitted.value = true
  form.value = { name: '', email: '', subject: '', message: '' }
}

const contactMethods = [
  {
    title: 'Email Us',
    description: 'General inquiries',
    value: 'hello@hiyo.app',
    icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
  },
  {
    title: 'Support',
    description: 'Help & technical issues',
    value: 'support@hiyo.app',
    icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z'
  },
  {
    title: 'Business',
    description: 'Partnership & collaboration',
    value: 'business@hiyo.app',
    icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
  }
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
          <span class="gradient-text">{{ t('contact.title') }}</span>
        </h1>
        <p class="text-xl text-gray-400 max-w-2xl mx-auto">
          {{ t('contact.subtitle') }}
        </p>
      </div>
    </section>

    <!-- Contact Methods -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="method in contactMethods"
            :key="method.title"
            class="card text-center group"
          >
            <div class="w-14 h-14 rounded-xl bg-gradient-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <svg class="w-7 h-7 text-primary-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="method.icon" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold mb-1">{{ method.title }}</h3>
            <p class="text-gray-400 text-sm mb-2">{{ method.description }}</p>
            <a :href="`mailto:${method.value}`" class="text-primary-pink hover:text-primary-purple transition-colors">
              {{ method.value }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form -->
    <section class="py-12">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="card">
          <h2 class="text-2xl font-bold mb-6 text-center">Send us a message</h2>

          <!-- Success Message -->
          <div v-if="isSubmitted" class="text-center py-12">
            <div class="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Message Sent!</h3>
            <p class="text-gray-400 mb-6">Thank you for reaching out. We'll get back to you soon.</p>
            <button @click="isSubmitted = false" class="btn-secondary">
              Send another message
            </button>
          </div>

          <!-- Form -->
          <form v-else @submit.prevent="handleSubmit" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium mb-2">{{ t('contact.form.name') }}</label>
                <input
                  v-model="form.name"
                  type="text"
                  required
                  class="w-full px-4 py-3 bg-dark-lighter border border-white/10 rounded-xl focus:border-primary-purple focus:outline-none transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label class="block text-sm font-medium mb-2">{{ t('contact.form.email') }}</label>
                <input
                  v-model="form.email"
                  type="email"
                  required
                  class="w-full px-4 py-3 bg-dark-lighter border border-white/10 rounded-xl focus:border-primary-purple focus:outline-none transition-colors"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium mb-2">{{ t('contact.form.subject') }}</label>
              <input
                v-model="form.subject"
                type="text"
                required
                class="w-full px-4 py-3 bg-dark-lighter border border-white/10 rounded-xl focus:border-primary-purple focus:outline-none transition-colors"
                placeholder="How can we help?"
              />
            </div>

            <div>
              <label class="block text-sm font-medium mb-2">{{ t('contact.form.message') }}</label>
              <textarea
                v-model="form.message"
                required
                rows="5"
                class="w-full px-4 py-3 bg-dark-lighter border border-white/10 rounded-xl focus:border-primary-purple focus:outline-none transition-colors resize-none"
                placeholder="Tell us more..."
              ></textarea>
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
              {{ isSubmitting ? 'Sending...' : t('contact.form.submit') }}
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- Social Links -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 class="text-xl font-semibold mb-6">Follow us on social media</h3>
        <div class="flex justify-center gap-4">
          <a href="#" class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-purple/30 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a href="#" class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-purple/30 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a href="#" class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-purple/30 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="#" class="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-purple/30 transition-colors">
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
