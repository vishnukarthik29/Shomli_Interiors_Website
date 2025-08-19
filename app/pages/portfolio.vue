<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <main class="pt-20">
      <section 
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        :style="sectionStyle"
      >
        <div class="text-center mb-16">
          <h1 class="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent">
            Our Portfolio
          </h1>
          <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore our collection of thoughtfully designed spaces that blend functionality with aesthetic excellence.
          </p>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="text-center py-32">
          <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p class="mt-4 text-gray-600 dark:text-gray-300">Loading portfolio...</p>
        </div>

        <!-- Portfolio Grid -->
        <div v-else-if="allProjects.length > 0">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div
              v-for="(project, index) in allProjects"
              :key="project.id"
              class="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
              :style="getProjectStyle(index)"
            >
              <div class="aspect-[4/3] overflow-hidden">
                <img
                  :src="project.image"
                  :alt="project.title"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div class="p-6">
                <div class="flex items-center gap-2 mb-2">
                  <span class="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-full">
                    {{ project.category }}
                  </span>
                  <span v-if="project.location" class="text-xs text-gray-500 dark:text-gray-400">
                    {{ project.location }}
                  </span>
                </div>
                <h3 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white">{{ project.title }}</h3>
                <p class="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                  {{ project.description }}
                </p>
                <p v-if="project.completionDate" class="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  Completed: {{ formatDate(project.completionDate) }}
                </p>
              </div>
            </div>
          </div>

          <!-- Load More Button -->
          <div v-if="hasMore" class="text-center mt-12">
            <button 
              @click="loadMore"
              :disabled="loadingMore"
              class="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="loadingMore" class="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-current"></span>
              <span v-else>Load More Projects</span>
              <Icon name="lucide:chevron-right" class="w-4 h-4" />
            </button>
          </div>

          <!-- End of Results -->
          <div v-else-if="allProjects.length > 0" class="text-center mt-12">
            <p class="text-gray-500 dark:text-gray-400 text-sm">
              You've viewed all {{ allProjects.length }} projects in our portfolio
            </p>
          </div>
        </div>

        <!-- Empty State -->
        <div v-else class="text-center py-32">
          <div class="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <Icon name="lucide:folder-open" class="w-12 h-12 text-gray-400 dark:text-gray-500" />
          </div>
          <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-2">No projects found</h3>
          <p class="text-gray-600 dark:text-gray-300">Check back soon for our latest work.</p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'

// Portfolio state
const allProjects = ref([])
const loading = ref(true)
const loadingMore = ref(false)
const currentPage = ref(1)
const itemsPerPage = 12
const hasMore = ref(true)

// Sample data - replace with your actual API
const sampleProjects = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    category: "Residential",
    location: "Mumbai",
    description: "A stunning contemporary villa featuring open-plan living spaces, premium materials, and seamless indoor-outdoor flow.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    completionDate: "2024-03-15"
  },
  {
    id: 2,
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi",
    description: "Innovative office design promoting collaboration and productivity with sustainable materials and cutting-edge technology.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    completionDate: "2024-02-10"
  },
  {
    id: 3,
    title: "Boutique Hotel Lobby",
    category: "Hospitality",
    location: "Bangalore",
    description: "Elegant hotel lobby design combining local cultural elements with contemporary luxury aesthetics.",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    completionDate: "2024-01-20"
  },
  {
    id: 4,
    title: "Penthouse Apartment",
    category: "Residential",
    location: "Mumbai",
    description: "High-end penthouse transformation with panoramic city views and bespoke furniture design.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    completionDate: "2023-12-05"
  },
  {
    id: 5,
    title: "Restaurant Interior",
    category: "Hospitality",
    location: "Goa",
    description: "Coastal restaurant design featuring natural materials, warm lighting, and open kitchen concept.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    completionDate: "2023-11-18"
  },
  {
    id: 6,
    title: "Tech Startup Office",
    category: "Commercial",
    location: "Hyderabad",
    description: "Dynamic workspace design with flexible areas, creative zones, and employee wellness features.",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
    completionDate: "2023-10-22"
  },
  {
    id: 7,
    title: "Family Home Renovation",
    category: "Residential",
    location: "Chennai",
    description: "Complete home transformation balancing traditional architecture with modern living requirements.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
    completionDate: "2023-09-12"
  },
  {
    id: 8,
    title: "Spa & Wellness Center",
    category: "Hospitality",
    location: "Kerala",
    description: "Tranquil spa design incorporating natural elements, water features, and calming color palettes.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    completionDate: "2023-08-30"
  },
  {
    id: 9,
    title: "Retail Flagship Store",
    category: "Commercial",
    location: "Mumbai",
    description: "Premium retail space design enhancing brand experience through innovative display and lighting solutions.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    completionDate: "2023-07-15"
  }
]

// Animation styles
const sectionStyle = ref({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
})

const getProjectStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${(index % 12) * 0.1}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${(index % 12) * 0.1}s`
})

// Methods
const loadProjects = async (page = 1) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const startIndex = (page - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const pageProjects = sampleProjects.slice(startIndex, endIndex)
    
    if (page === 1) {
      allProjects.value = pageProjects
    } else {
      allProjects.value = [...allProjects.value, ...pageProjects]
    }
    
    hasMore.value = endIndex < sampleProjects.length
    loading.value = false
    loadingMore.value = false
    
    // Animate new items
    setTimeout(() => {
      const newElements = document.querySelectorAll('[style*="translateY(20px)"]')
      newElements.forEach((el, index) => {
        setTimeout(() => {
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
        }, index * 50)
      })
    }, 100)
    
  } catch (error) {
    console.error('Error loading projects:', error)
    loading.value = false
    loadingMore.value = false
  }
}

const loadMore = () => {
  if (!loadingMore.value && hasMore.value) {
    loadingMore.value = true
    currentPage.value++
    loadProjects(currentPage.value)
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Lifecycle
onMounted(() => {
  // Initial animation
  setTimeout(() => {
    sectionStyle.value = {
      opacity: 1,
      transform: 'translateY(0)',
      transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }, 200)
  
  // Load initial projects
  loadProjects()
})

// Meta tags
useHead({
  title: 'Portfolio - Shomli Interiors',
  meta: [
    {
      name: 'description',
      content: 'Explore our collection of thoughtfully designed spaces that blend functionality with aesthetic excellence. View our portfolio of residential, commercial, and hospitality projects.'
    }
  ]
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  /* -webkit-line-clamp: 2; */
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.bg-clip-text {
  -webkit-background-clip: text;
  background-clip: text;
}
</style>