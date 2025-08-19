<template>
  <section class="py-24 ">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">Featured Projects</h2>
        <p class="mt-4 text-[#843E8F]">A glimpse into our finest work.</p>
      </div>
      
      <div v-if="featuredProjects && featuredProjects.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div
          v-for="(project, index) in featuredProjects"
          :key="project.id"
          class="group bg-[#708090]  rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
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
          <!-- <div class="p-6">
            <div class="flex items-center gap-2 mb-2">
              <span class="text-xs font-medium text-[#708090]  bg-[#EADBC8]  px-2 py-1 rounded-full">
                {{ project.category }}
              </span>
              <span v-if="project.location" class="text-xs text-[#EADBC8]">
                {{ project.location }}
              </span>
            </div>
            <h3 class="text-xl font-semibold mb-2 text-[#eadbc8]">{{ project.title }}</h3>
            <p class="text-gray-600  text-sm line-clamp-2">
              {{ project.description }}
            </p>
          </div> -->
        </div>
      </div>
      
      <div v-else class="text-center py-16">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p class="mt-4 text-gray-900   dark:text-gray-300">Loading projects...</p>
      </div>
      
      <div class="text-center mt-12">
        <NuxtLink to="/portfolio">
          <button class="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-600 bg-[#708090]  text-gray-700  hover:bg-[#4ad1a4] hover:text-[#dc0c77]  font-medium rounded-lg transition-all duration-200">

            View All Projects 
            <Icon name="lucide:arrow-right" class="w-4 h-4" />
          </button>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Props (optional - for passing projects from parent)
const props = defineProps({
  projects: {
    type: Array,
    default: () => []
  }
})

// Sample data - replace with your actual API calls or use props
const featuredProjects = ref(props.projects.length > 0 ? props.projects : [
  {
    id: 1,
    title: "Modern Living Space",
    category: "Residential",
    location: "Mumbai",
    description: "A contemporary apartment transformation featuring clean lines and sophisticated color palette.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80"
  },
  {
    id: 2,
    title: "Corporate Office Design",
    category: "Commercial",
    location: "Delhi",
    description: "Innovative workspace design promoting collaboration and productivity in a tech startup environment.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
  },
  {
    id: 3,
    title: "Modern Living Space",
    category: "Residential",
    location: "Mumbai",
    description: "A contemporary apartment transformation featuring clean lines and sophisticated color palette.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80"
  },
  {
    id: 4,
    title: "Corporate Office Design",
    category: "Commercial",
    location: "Delhi",
    description: "Innovative workspace design promoting collaboration and productivity in a tech startup environment.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
  },
  {
    id: 5,
    title: "Modern Living Space",
    category: "Residential",
    location: "Mumbai",
    description: "A contemporary apartment transformation featuring clean lines and sophisticated color palette.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80"
  },
  {
    id: 6,
    title: "Corporate Office Design",
    category: "Commercial",
    location: "Delhi",
    description: "Innovative workspace design promoting collaboration and productivity in a tech startup environment.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
  }
])

const getProjectStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`
})

// Animate on mount
onMounted(() => {
  setTimeout(() => {
    const elements = document.querySelectorAll('[style*="translateY(20px)"]')
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, index * 100)
    })
  }, 500)
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>