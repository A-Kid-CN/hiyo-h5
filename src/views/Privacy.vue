<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const sections = [
  {
    title: 'Information We Collect',
    content: `We collect information you provide directly to us, such as when you create an account, update your profile, use the interactive features of our Services, participate in any interactive features, surveys, contests, promotions, or events.

The types of information we may collect include:
- Account information (email, username, password)
- Profile information (name, photo, bio, age, gender)
- Communications data (messages, calls)
- Usage information (how you interact with our Services)
- Device information (device type, operating system, unique device identifiers)`
  },
  {
    title: 'How We Use Your Information',
    content: `We use the information we collect to:
- Provide, maintain, and improve our Services
- Match you with other users based on your preferences
- Send you technical notices, updates, security alerts, and support messages
- Respond to your comments, questions, and requests
- Monitor and analyze trends, usage, and activities
- Detect, investigate, and prevent fraudulent transactions and other illegal activities
- Personalize and improve your experience`
  },
  {
    title: 'Information Sharing',
    content: `We do not share your personal information with third parties except in the following circumstances:
- With your consent
- With service providers who assist us in providing our Services
- To comply with legal obligations
- To protect and defend our rights and property
- With other users as part of the normal functioning of the Services (such as your profile information)`
  },
  {
    title: 'Data Security',
    content: `We take reasonable measures to help protect your personal information from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction. All data is encrypted in transit and at rest. We use industry-standard security protocols and regularly audit our systems for vulnerabilities.`
  },
  {
    title: 'Your Rights',
    content: `You have the right to:
- Access your personal data
- Correct inaccurate data
- Delete your data
- Object to processing of your data
- Export your data
- Withdraw consent at any time

To exercise these rights, please contact us at privacy@vibe.app`
  },
  {
    title: 'Contact Us',
    content: `If you have any questions about this Privacy Policy, please contact us at:
Email: privacy@hiyo.app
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
          <span class="gradient-text">{{ t('privacy.title') }}</span>
        </h1>
        <p class="text-gray-400">
          {{ t('privacy.updated') }}: December 2024
        </p>
      </div>
    </section>

    <!-- Content -->
    <section class="py-8">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="prose prose-invert max-w-none">
          <p class="text-gray-400 mb-8">
            At Hiyo, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and website.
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
