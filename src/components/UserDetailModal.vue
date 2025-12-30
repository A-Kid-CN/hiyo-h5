<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = defineProps({
  user: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['close'])

const currentPhotoIndex = ref(0)

const photos = computed(() => {
  if (!props.user.photos) return []
  return props.user.photos.map(p => p.photo_url || p)
})

const hasVoice = computed(() => {
  return props.user.voice_url && props.user.voice_url.trim() !== ''
})

const isPlaying = ref(false)
const audioRef = ref(null)

function toggleVoice() {
  if (!audioRef.value) return

  if (isPlaying.value) {
    audioRef.value.pause()
  } else {
    audioRef.value.play()
  }
  isPlaying.value = !isPlaying.value
}

function onAudioEnded() {
  isPlaying.value = false
}

function getSexIcon(sex) {
  if (sex === 1) return '\u2642'
  if (sex === 2) return '\u2640'
  return ''
}

function getSexClass(sex) {
  if (sex === 1) return 'text-blue-400'
  if (sex === 2) return 'text-pink-400'
  return 'text-gray-400'
}

function nextPhoto() {
  if (currentPhotoIndex.value < photos.value.length - 1) {
    currentPhotoIndex.value++
  } else {
    currentPhotoIndex.value = 0
  }
}

function prevPhoto() {
  if (currentPhotoIndex.value > 0) {
    currentPhotoIndex.value--
  } else {
    currentPhotoIndex.value = photos.value.length - 1
  }
}

onMounted(() => {
  document.body.style.overflow = 'hidden'
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
      <!-- Backdrop -->
      <div
        class="absolute inset-0 bg-black/80 backdrop-blur-sm"
        @click="emit('close')"
      ></div>

      <!-- Modal -->
      <div class="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-dark-card rounded-3xl border border-white/10 shadow-2xl">
        <!-- Close button -->
        <button
          @click="emit('close')"
          class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
        >
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Avatar/Background section -->
        <div class="relative aspect-square">
          <img
            v-if="user.background_image_url || user.avatar_url"
            :src="user.background_image_url || user.avatar_url"
            :alt="user.name"
            class="w-full h-full object-cover"
          />
          <div v-else class="w-full h-full flex items-center justify-center bg-gradient-primary/20">
            <span class="text-8xl text-white/50">{{ user.name?.charAt(0) }}</span>
          </div>

          <!-- Gradient overlay -->
          <div class="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-dark-card to-transparent"></div>
        </div>

        <!-- User info -->
        <div class="px-6 pb-6 -mt-16 relative">
          <!-- Name and sex -->
          <div class="flex items-center gap-3 mb-2">
            <h2 class="text-2xl font-bold">{{ user.name }}</h2>
            <span
              v-if="user.sex"
              :class="[getSexClass(user.sex), 'text-xl']"
            >
              {{ getSexIcon(user.sex) }}
            </span>
            <span v-if="user.age" class="text-gray-400 text-sm">{{ user.age }}{{ t('users.age_unit') }}</span>
          </div>

          <!-- ID -->
          <div class="text-sm text-gray-500 mb-4">
            ID: {{ user.account_id }}
          </div>

          <!-- Stats row -->
          <div class="flex gap-6 mb-4 text-center">
            <div>
              <div class="text-lg font-semibold text-primary-pink">{{ user.fans_count || 0 }}</div>
              <div class="text-xs text-gray-500">{{ t('users.fans') }}</div>
            </div>
            <div>
              <div class="text-lg font-semibold text-primary-purple">{{ user.attention_count || 0 }}</div>
              <div class="text-xs text-gray-500">{{ t('users.following') }}</div>
            </div>
            <div>
              <div class="text-lg font-semibold text-primary-violet">{{ user.look_me_count || 0 }}</div>
              <div class="text-xs text-gray-500">{{ t('users.look_me') }}</div>
            </div>
            <div>
              <div class="text-lg font-semibold text-yellow-400">Lv.{{ user.user_level || 1 }}</div>
              <div class="text-xs text-gray-500">{{ t('users.level') }}</div>
            </div>
          </div>

          <!-- Signature -->
          <div v-if="user.signature" class="mb-4">
            <p class="text-gray-300">{{ user.signature }}</p>
          </div>

          <!-- Basic info tags -->
          <div class="flex flex-wrap gap-2 mb-4">
            <span v-if="user.constellation" class="px-3 py-1 bg-dark-lighter rounded-full text-sm text-gray-300">
              {{ user.constellation }}
            </span>
            <span v-if="user.birth_day" class="px-3 py-1 bg-dark-lighter rounded-full text-sm text-gray-300">
              {{ user.birth_day }}
            </span>
            <span v-if="user.height" class="px-3 py-1 bg-dark-lighter rounded-full text-sm text-gray-300">
              {{ user.height }}cm
            </span>
            <span v-if="user.weight" class="px-3 py-1 bg-dark-lighter rounded-full text-sm text-gray-300">
              {{ user.weight }}kg
            </span>
            <span v-if="user.job" class="px-3 py-1 bg-dark-lighter rounded-full text-sm text-gray-300">
              {{ user.job }}
            </span>
            <span v-if="user.profile?.join_duration" class="px-3 py-1 bg-dark-lighter rounded-full text-sm text-gray-300">
              {{ t('users.join_duration') }}: {{ user.profile.join_duration }}
            </span>
            <span v-if="user.profile?.circle_propert" class="px-3 py-1 bg-primary-purple/20 rounded-full text-sm text-primary-purple">
              {{ user.profile.circle_propert }}
            </span>
          </div>

          <!-- Location -->
          <div v-if="user.current_address || user.resident" class="flex items-center gap-2 mb-4 text-sm text-gray-400">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{{ user.current_address || user.resident }}</span>
          </div>

          <!-- Phone -->
          <div v-if="user.phone" class="mb-4">
            <div class="flex items-center gap-3 p-3 bg-dark-lighter rounded-xl">
              <svg class="w-5 h-5 text-primary-pink" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span class="text-gray-300">{{ user.phone }}</span>
            </div>
          </div>

          <!-- Voice -->
          <div v-if="hasVoice" class="mb-4">
            <div class="flex items-center gap-4 p-3 bg-dark-lighter rounded-xl">
              <button
                @click="toggleVoice"
                class="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center hover:scale-105 transition-transform flex-shrink-0"
              >
                <svg v-if="!isPlaying" class="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                </svg>
              </button>
              <div class="flex-1 min-w-0">
                <div class="text-sm text-gray-400 mb-1">{{ t('users.voice_intro') }} <span v-if="user.voice_duration">({{ user.voice_duration }}s)</span></div>
                <div class="h-6 flex items-center gap-0.5">
                  <div
                    v-for="i in 25"
                    :key="i"
                    class="w-1 bg-primary-purple rounded-full transition-all duration-150"
                    :class="isPlaying ? 'animate-pulse' : ''"
                    :style="{ height: `${Math.random() * 20 + 4}px` }"
                  ></div>
                </div>
              </div>
              <audio
                ref="audioRef"
                :src="user.voice_url"
                @ended="onAudioEnded"
                class="hidden"
              ></audio>
            </div>
          </div>

          <!-- Profile info -->
          <div v-if="user.profile" class="mb-4 space-y-2">
            <div v-if="user.profile.interest" class="p-3 bg-dark-lighter rounded-xl">
              <div class="text-xs text-gray-500 mb-1">{{ t('users.interest') }}</div>
              <div class="text-sm text-gray-300">{{ user.profile.interest }}</div>
            </div>
            <div v-if="user.profile.trait" class="p-3 bg-dark-lighter rounded-xl">
              <div class="text-xs text-gray-500 mb-1">{{ t('users.trait') }}</div>
              <div class="text-sm text-gray-300">{{ user.profile.trait }}</div>
            </div>
            <div v-if="user.profile.demand" class="p-3 bg-dark-lighter rounded-xl">
              <div class="text-xs text-gray-500 mb-1">{{ t('users.demand') }}</div>
              <div class="text-sm text-primary-pink">{{ user.profile.demand }}</div>
            </div>
            <div v-if="user.profile.reject" class="p-3 bg-dark-lighter rounded-xl">
              <div class="text-xs text-gray-500 mb-1">{{ t('users.reject') }}</div>
              <div class="text-sm text-red-400">{{ user.profile.reject }}</div>
            </div>
            <div v-if="user.profile.circle_level || user.profile.circle_exp" class="p-3 bg-dark-lighter rounded-xl">
              <div class="text-xs text-gray-500 mb-1">{{ t('users.circle_info') }}</div>
              <div class="text-sm text-gray-300">
                <span v-if="user.profile.circle_level">{{ user.profile.circle_level }}</span>
                <span v-if="user.profile.circle_level && user.profile.circle_exp"> · </span>
                <span v-if="user.profile.circle_exp">{{ user.profile.circle_exp }}</span>
              </div>
            </div>
          </div>

          <!-- Photos -->
          <div v-if="photos.length > 0" class="mb-4">
            <h3 class="text-base font-semibold mb-2">{{ t('users.photos') }}</h3>

            <!-- Photo carousel -->
            <div class="relative">
              <div class="aspect-[4/3] rounded-xl overflow-hidden bg-dark-lighter">
                <img
                  :src="photos[currentPhotoIndex]"
                  class="w-full h-full object-cover"
                />
              </div>

              <!-- Carousel controls -->
              <div v-if="photos.length > 1" class="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2">
                <button
                  @click="prevPhoto"
                  class="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
                >
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  @click="nextPhoto"
                  class="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center hover:bg-black/70 transition-colors"
                >
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <!-- Indicators -->
              <div v-if="photos.length > 1" class="absolute bottom-2 inset-x-0 flex justify-center gap-1.5">
                <div
                  v-for="(_, index) in photos"
                  :key="index"
                  @click="currentPhotoIndex = index"
                  :class="[
                    'w-1.5 h-1.5 rounded-full cursor-pointer transition-all',
                    currentPhotoIndex === index ? 'bg-white w-3' : 'bg-white/50'
                  ]"
                ></div>
              </div>
            </div>

            <!-- Thumbnails -->
            <div v-if="photos.length > 1" class="flex gap-2 mt-2 overflow-x-auto pb-1">
              <div
                v-for="(photo, index) in photos"
                :key="index"
                @click="currentPhotoIndex = index"
                :class="[
                  'w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer border-2 transition-all',
                  currentPhotoIndex === index ? 'border-primary-purple' : 'border-transparent'
                ]"
              >
                <img :src="photo" class="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <!-- Action buttons -->
          <div class="flex gap-3">
            <button class="flex-1 btn-primary !py-2.5 text-sm">
              {{ t('users.add_friend') }}
            </button>
            <button class="flex-1 btn-secondary !py-2.5 text-sm">
              {{ t('users.send_message') }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
