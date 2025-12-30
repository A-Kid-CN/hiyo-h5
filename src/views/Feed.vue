<template>
  <div class="feed-container bg-gray-50 min-h-screen py-8">
    <div class="max-w-2xl mx-auto px-4">
      <h1 class="text-3xl font-bold text-center mb-8 text-gray-800">{{ $t('feed.title') }}</h1>
      
      <div v-if="loading && posts.length === 0" class="text-center py-8">
        <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto"></div>
      </div>

      <div v-else class="space-y-6">
        <div v-for="post in posts" :key="post.post_id" class="bg-white rounded-lg shadow-sm p-4 transition duration-300 hover:shadow-md">
          <!-- Header -->
          <div class="flex items-center mb-4">
            <img 
              :src="post.user_avatar || defaultAvatar" 
              class="w-10 h-10 rounded-full object-cover border border-gray-200"
              alt="Avatar"
            >
            <div class="ml-3">
              <div class="font-semibold text-gray-900">{{ post.user_name || 'Unknown User' }}</div>
              <div class="text-xs text-gray-500">{{ formatDate(post.created_at) }}</div>
            </div>
          </div>

          <!-- Content -->
          <div class="text-gray-800 mb-4 whitespace-pre-wrap">{{ post.title }}</div>

          <!-- Images -->
          <div v-if="post.first_image" class="mb-4">
             <div :class="{'grid grid-cols-3 gap-2': getImages(post.first_image).length > 1, 'w-full': getImages(post.first_image).length === 1}">
                <img 
                  v-for="(img, idx) in getImages(post.first_image)" 
                  :key="idx" 
                  :src="img" 
                  class="rounded-lg object-cover w-full h-auto max-h-96 cursor-pointer"
                  :class="{'h-32': getImages(post.first_image).length > 1}"
                  loading="lazy"
                  @click="previewImage(img)"
                >
             </div>
          </div>

          <!-- Footer -->
          <div class="flex items-center justify-between pt-4 border-t border-gray-100 text-gray-500 text-sm">
             <div class="flex items-center space-x-1 cursor-pointer hover:text-red-500" @click="handleLike(post)">
               <span>{{ post.is_liked ? '❤️' : '🤍' }}</span>
               <span>{{ post.likes_count }}</span>
             </div>
             <div class="flex items-center space-x-1 cursor-pointer hover:text-blue-500">
               <span>💬</span>
               <span>Comment</span>
             </div>
          </div>
        </div>
      </div>

      <!-- Load More -->
      <div v-if="hasMore" class="text-center mt-8 pb-8">
        <button 
          @click="loadMore" 
          :disabled="loading"
          class="px-6 py-2 bg-white border border-gray-300 rounded-full text-gray-600 hover:bg-gray-50 focus:outline-none disabled:opacity-50"
        >
          {{ loading ? 'Loading...' : $t('feed.loadMore') }}
        </button>
      </div>
      <div v-else-if="posts.length > 0" class="text-center mt-8 pb-8 text-gray-400 text-sm">
        {{ $t('feed.noMore') }}
      </div>
      <div v-else class="text-center mt-8 pb-8 text-gray-400 text-sm">
        {{ $t('feed.empty') }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const posts = ref([])
const loading = ref(false)
const page = ref(1)
const pageSize = 10
const hasMore = ref(true)
const defaultAvatar = 'https://via.placeholder.com/40'

const fetchPosts = async () => {
  if (loading.value) return
  loading.value = true
  
  try {
    const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || ''}/api/posts?page=${page.value}&page_size=${pageSize}`)
    const result = await response.json()
    
    if (result.code === 0 && result.data && result.data.posts) {
      const newPosts = result.data.posts
      if (newPosts.length < pageSize) {
        hasMore.value = false
      }
      posts.value = [...posts.value, ...newPosts]
      page.value++
    } else {
      hasMore.value = false
    }
  } catch (error) {
    console.error('Failed to fetch posts:', error)
  } finally {
    loading.value = false
  }
}

const loadMore = () => {
  fetchPosts()
}

const getImages = (imageStr) => {
  if (!imageStr) return []
  return imageStr.split(',').map(url => url.split('<')[0]).filter(url => url.trim() !== '')
}

const formatDate = (dateStr) => {
  return dateStr
}

const handleLike = (post) => {
  console.log('Like post:', post.post_id)
}

const previewImage = (url) => {
  window.open(url, '_blank')
}

onMounted(() => {
  fetchPosts()
})
</script>
