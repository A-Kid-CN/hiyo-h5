<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { userApi } from '@/api'
import UserDetailModal from '@/components/UserDetailModal.vue'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

const users = ref([])
const loading = ref(false)
const loadingMore = ref(false)
const hasMore = ref(true)
const total = ref(0)
const offset = ref(0)
const limit = 20
const selectedSex = ref(0)
const selectedUser = ref(null)
const showModal = ref(false)

onMounted(() => {
  const sexParam = route.query.sex
  if (sexParam && [1, 2].includes(Number(sexParam))) {
    selectedSex.value = Number(sexParam)
  }
  loadUsers()
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

watch(selectedSex, (newVal) => {
  router.replace({
    query: newVal > 0 ? { sex: newVal } : {}
  })
  users.value = []
  offset.value = 0
  hasMore.value = true
  loadUsers()
})

async function loadUsers() {
  if (loading.value || loadingMore.value) return

  const isFirstPage = offset.value === 0
  if (isFirstPage) {
    loading.value = true
  } else {
    loadingMore.value = true
  }

  try {
    const params = { limit, offset: offset.value }
    if (selectedSex.value > 0) {
      params.sex = selectedSex.value
    }

    const res = await userApi.getPremiumUsers(params)
    const newUsers = res.data.users || []

    if (isFirstPage) {
      users.value = newUsers
    } else {
      users.value = [...users.value, ...newUsers]
    }

    total.value = res.data.total
    offset.value += newUsers.length
    hasMore.value = newUsers.length === limit
  } catch (error) {
    console.error('Failed to load premium users:', error)
  } finally {
    loading.value = false
    loadingMore.value = false
  }
}

let scrollTimer = null
function handleScroll() {
  if (scrollTimer) return
  scrollTimer = setTimeout(() => {
    scrollTimer = null
    if (loadingMore.value || !hasMore.value) return

    const scrollHeight = document.documentElement.scrollHeight
    const scrollTop = document.documentElement.scrollTop
    const clientHeight = document.documentElement.clientHeight

    if (scrollTop + clientHeight >= scrollHeight - 500) {
      loadUsers()
    }
  }, 100)
}

async function openUserDetail(user) {
  try {
    const res = await userApi.getUserDetail(user.id)
    selectedUser.value = res.data
    showModal.value = true
  } catch (error) {
    console.error('Failed to load user detail:', error)
  }
}

function closeModal() {
  showModal.value = false
  selectedUser.value = null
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
</script>

<template>
  <div class="min-h-screen pt-20 pb-12">
    <!-- Page header -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
      <div class="text-center">
        <h1 class="text-3xl md:text-4xl font-bold mb-4">
          <span class="gradient-text">{{ t('premium.title') }}</span>
        </h1>
        <p class="text-gray-400">{{ t('premium.subtitle') }}</p>
      </div>

      <!-- Sex filter -->
      <div class="flex justify-center gap-4 mt-6">
        <button
          v-for="option in [
            { value: 0, label: t('users.filter.all') },
            { value: 1, label: t('users.filter.male') },
            { value: 2, label: t('users.filter.female') }
          ]"
          :key="option.value"
          @click="selectedSex = option.value"
          :class="[
            'px-6 py-2 rounded-full transition-all duration-300',
            selectedSex === option.value
              ? 'bg-gradient-primary text-white'
              : 'bg-dark-card border border-white/10 text-gray-300 hover:border-primary-purple/50'
          ]"
        >
          {{ option.label }}
        </button>
      </div>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="flex justify-center py-20">
      <div class="w-12 h-12 rounded-full border-4 border-primary-purple border-t-transparent animate-spin"></div>
    </div>

    <!-- Users grid -->
    <div v-else class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
        <div
          v-for="user in users"
          :key="user.id"
          @click="openUserDetail(user)"
          class="break-inside-avoid card cursor-pointer hover:scale-[1.02] hover:glow group relative"
        >
          <!-- Premium badge -->
          <div class="absolute top-2 left-2 z-10 px-2 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full text-xs font-semibold text-white shadow-lg">
            {{ t('premium.badge') }}
          </div>

          <!-- Avatar -->
          <div class="aspect-square rounded-xl overflow-hidden mb-4 bg-dark-lighter">
            <img
              v-if="user.avatar_url"
              :src="user.avatar_url"
              :alt="user.name"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div v-else class="w-full h-full flex items-center justify-center bg-gradient-primary/20">
              <span class="text-4xl text-white/50">{{ user.name?.charAt(0) }}</span>
            </div>
          </div>

          <!-- User info -->
          <div class="space-y-2">
            <!-- Name and sex -->
            <div class="flex items-center gap-2">
              <h3 class="font-semibold text-lg truncate">{{ user.name }}</h3>
              <span v-if="user.sex" :class="getSexClass(user.sex)" class="text-lg">
                {{ getSexIcon(user.sex) }}
              </span>
              <span v-if="user.age" class="text-xs text-gray-400">{{ user.age }}{{ t('users.age_unit') }}</span>
            </div>

            <!-- Tags -->
            <div class="flex flex-wrap gap-1">
              <span v-if="user.user_level" class="px-1.5 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs rounded">
                Lv.{{ user.user_level }}
              </span>
              <span v-if="user.constellation" class="px-1.5 py-0.5 bg-purple-500/20 text-purple-300 text-xs rounded">
                {{ user.constellation }}
              </span>
              <span v-if="user.height" class="px-1.5 py-0.5 bg-dark-lighter text-gray-400 text-xs rounded">
                {{ user.height }}cm
              </span>
            </div>

            <!-- Location -->
            <div v-if="user.current_address" class="flex items-center gap-1 text-xs text-gray-500">
              <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              <span class="truncate">{{ user.current_address }}</span>
            </div>

            <!-- Signature -->
            <p class="text-sm text-gray-400 line-clamp-2">
              {{ user.signature || t('users.no_signature') }}
            </p>

            <!-- Stats -->
            <div class="flex gap-3 text-xs text-gray-500 pt-1 border-t border-white/5">
              <span><span class="text-primary-pink">{{ user.fans_count || 0 }}</span> {{ t('users.fans') }}</span>
              <span><span class="text-primary-purple">{{ user.charm || 0 }}</span> {{ t('users.charm') }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading more -->
      <div v-if="loadingMore" class="flex justify-center py-8">
        <div class="w-8 h-8 rounded-full border-3 border-primary-purple border-t-transparent animate-spin"></div>
      </div>

      <!-- No more -->
      <div v-if="!hasMore && users.length > 0" class="text-center py-8 text-gray-500">
        {{ t('users.no_more') }}
      </div>

      <!-- Empty state -->
      <div v-if="!loading && users.length === 0" class="text-center py-20">
        <div class="text-gray-500 text-lg">{{ t('premium.empty') }}</div>
      </div>
    </div>

    <!-- User detail modal -->
    <UserDetailModal
      v-if="showModal && selectedUser"
      :user="selectedUser"
      @close="closeModal"
    />
  </div>
</template>
