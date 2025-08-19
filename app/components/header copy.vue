<template>
  <header 
    class="fixed top-0 left-0 right-0 z-50 bg-[#EADBC8]-900  "
    :style="headerStyle"
  >
    <div class="max-w-7xl mx-auto flex h-15 items-center justify-between px-4 sm:px-6 lg:px-8">
      <NuxtLink 
        to="/" 
        class="text-2xl font-bold tracking-tight text-white  hover:text-[#843E8f] dark:hover:text-[#843E8f] transition-colors duration-200"
      >
        <!-- <img 
          src="../assets/images/logo.png" 
          alt="Shomli Interiors Logo" 
          class="h-8 w-auto"></img> -->

        <span class="font-playfair text-5xl tracking-tight">Shomli Interiors</span>
      </NuxtLink>
      
      <nav class="hidden md:flex items-center gap-8 font-nunito font-light ">
        <NuxtLink
          v-for="item in menuItems"
          :key="item.name"
          :to="item.path"
          class="text-white transition-colors duration-200 relative group"
          active-class=""
        >
          {{ item.name }}
          <span class="absolute inset-x-0 -bottom-1 h-0.5 bg-[#4AD1A4]  transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200"></span>
        </NuxtLink>
      </nav>
      
      <!-- <div class="hidden md:flex items-center gap-4">
        <button 
          class="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg font-medium transition-all duration-200 hover:shadow-md"
        >
          Get a Quote
        </button>
        <button 
          class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200 hover:shadow-md transform hover:scale-105"
        >
          Dashboard
        </button>
      </div> -->
      
      <!-- Mobile menu button -->
      <button 
        class="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
        @click="toggleMobileMenu"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
    </div>
    
    <!-- Mobile menu -->
    <div 
      v-if="isMobileMenuOpen"
      class="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700"
    >
      <nav class="px-4 py-6 space-y-4">
        <NuxtLink
          v-for="item in menuItems"
          :key="`mobile-${item.name}`"
          :to="item.path"
          class="block text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium py-2 transition-colors duration-200"
          active-class=""
          @click="isMobileMenuOpen = false"
        >
          {{ item.name }}
        </NuxtLink>
        <!-- <div class="pt-4 space-y-3">
          <button 
            class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg font-medium transition-all duration-200"
          >
            Get a Quote
          </button>
          <button 
            class="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200"
          >
            Dashboard
          </button>
        </div> -->
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const menuItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Portfolio", path: "/portfolio" },
  { name: "Service", path: "/portfolio" },
  { name: "Clients", path: "/portfolio" },
  { name: "Contact", path: "/contact" },
]

// Mobile menu state
const isMobileMenuOpen = ref(false)

// Animation state
const headerStyle = ref({
  transform: 'translateY(0)',
  opacity: 0,
  transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
})

// Animate on mount
onMounted(() => {
  setTimeout(() => {
    headerStyle.value = {
      transform: 'translateY(0)',
      opacity: 1,
      transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }, 100)
})

// Toggle mobile menu
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

// Close mobile menu when clicking outside or on escape
onMounted(() => {
  document.addEventListener('click', (e) => {
    if (!e.target.closest('header')) {
      isMobileMenuOpen.value = false
    }
  })
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      isMobileMenuOpen.value = false
    }
  })
})
</script>

<style scoped>
/* Add any additional styles here if needed */
</style>