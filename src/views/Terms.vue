<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const sections = [
  {
    title: 'Acceptance of Terms',
    content: `By accessing or using Hiyo, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our Services.

These Terms apply to all users of the Services, including users who contribute content, information, and other materials or services.`
  },
  {
    title: 'Eligibility',
    content: `You must be at least 18 years old to use Hiyo. By using our Services, you represent and warrant that you:
- Are at least 18 years of age
- Have the legal capacity to enter into a binding agreement
- Are not prohibited from using the Services under applicable laws
- Will comply with these Terms and all applicable laws`
  },
  {
    title: 'Account Registration',
    content: `To use certain features of Hiyo, you must register for an account. You agree to:
- Provide accurate, current, and complete information
- Maintain and update your information to keep it accurate
- Maintain the security of your password
- Accept responsibility for all activities under your account
- Notify us immediately of any unauthorized use`
  },
  {
    title: 'User Conduct',
    content: `You agree not to:
- Use the Services for any illegal purpose
- Harass, abuse, or harm other users
- Impersonate any person or entity
- Post false, misleading, or deceptive content
- Transmit any viruses, malware, or harmful code
- Attempt to gain unauthorized access to our systems
- Use automated means to access the Services
- Interfere with the proper functioning of the Services`
  },
  {
    title: 'Content Guidelines',
    content: `You are solely responsible for the content you post. You agree not to post content that:
- Is illegal, harmful, or offensive
- Infringes intellectual property rights
- Contains personal information of others without consent
- Is spam or commercial solicitation
- Contains sexually explicit material involving minors
- Promotes violence, discrimination, or hatred`
  },
  {
    title: 'Intellectual Property',
    content: `The Services and all content, features, and functionality are owned by Hiyo and are protected by international copyright, trademark, and other intellectual property laws.

You retain ownership of content you create, but grant us a license to use, modify, and display such content in connection with the Services.`
  },
  {
    title: 'Termination',
    content: `We may terminate or suspend your account at any time, with or without cause, with or without notice. Upon termination:
- Your right to use the Services will immediately cease
- We may delete your account and all associated data
- Provisions that should survive termination will remain in effect`
  },
  {
    title: 'Disclaimer of Warranties',
    content: `THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND. WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.

We do not guarantee that the Services will be uninterrupted, secure, or error-free.`
  },
  {
    title: 'Limitation of Liability',
    content: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, HIYO SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, OR OTHER INTANGIBLE LOSSES.

Our total liability shall not exceed the amount you paid us in the twelve months preceding the claim.`
  },
  {
    title: 'Contact Information',
    content: `If you have questions about these Terms, please contact us:
Email: legal@hiyo.app
Address: Singapore, Southeast Asia`
  }
]
</script>

<template>
  <div class="pt-24 pb-20">
    <!-- Hero -->
    <section class="py-16">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-4">
          <span class="gradient-text">{{ t('terms.title') }}</span>
        </h1>
        <p class="text-gray-400">
          {{ t('terms.updated') }}: December 2024
        </p>
      </div>
    </section>

    <!-- Content -->
    <section class="py-8">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="prose prose-invert max-w-none">
          <p class="text-gray-400 mb-8">
            Welcome to Hiyo. These Terms of Service ("Terms") govern your use of our mobile application and website (collectively, the "Services"). Please read these Terms carefully before using our Services.
          </p>

          <div class="space-y-8">
            <div
              v-for="(section, index) in sections"
              :key="section.title"
              class="card"
            >
              <h2 class="text-xl font-semibold mb-4 flex items-center gap-3">
                <span class="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center text-sm font-bold">
                  {{ index + 1 }}
                </span>
                {{ section.title }}
              </h2>
              <div class="text-gray-400 whitespace-pre-line leading-relaxed">
                {{ section.content }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
