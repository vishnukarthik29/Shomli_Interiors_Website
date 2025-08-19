<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <main>
      <!-- Hero Section -->
      <section 
        class="flex flex-col items-center justify-center text-center px-4 py-32 md:py-48 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800"
        :style="heroStyle"
      >
        <h1 class="text-5xl md:text-7xl font-bold tracking-tighter bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent">
          Designing Dreams, Building Reality.
        </h1>
        <p class="mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
          Shomli Interiors transforms your vision into beautifully crafted spaces. From cozy homes to modern offices, we create environments that inspire.
        </p>
        <NuxtLink to="/portfolio">
          <button class="mt-8 inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg">
            Explore Our Work 
            <Icon name="lucide:arrow-right" class="w-5 h-5" />
          </button>
        </NuxtLink>
      </section>

      <!-- Featured Projects -->
      <section class="py-24 bg-gray-50 dark:bg-gray-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">Featured Projects</h2>
            <p class="mt-4 text-gray-600 dark:text-gray-300">A glimpse into our finest work.</p>
          </div>
          
          <div v-if="featuredProjects && featuredProjects.length > 0" class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              v-for="(project, index) in featuredProjects"
              :key="project.id"
              class="group bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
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
                <h3 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{{ project.title }}</h3>
                <p class="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                  {{ project.description }}
                </p>
              </div>
            </div>
          </div>
          
          <div v-else class="text-center py-16">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p class="mt-4 text-gray-600 dark:text-gray-300">Loading projects...</p>
          </div>
          
          <div class="text-center mt-12">
            <NuxtLink to="/portfolio">
              <button class="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium rounded-lg transition-all duration-200">
                View All Projects 
                <Icon name="lucide:arrow-right" class="w-4 h-4" />
              </button>
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- Services -->
      <section class="py-24 bg-white dark:bg-gray-900">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">Our Services</h2>
            <p class="mt-4 text-gray-600 dark:text-gray-300">Comprehensive solutions for every space.</p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div
              v-for="(service, index) in services"
              :key="service.title"
              class="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
              :style="getServiceStyle(index)"
            >
              <div class="w-12 h-12 mx-auto mb-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Icon :name="service.icon" class="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white">{{ service.title }}</h3>
              <p class="text-gray-600 dark:text-gray-300 text-sm">{{ service.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Testimonials -->
      <section class="py-24 bg-gray-50 dark:bg-gray-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">What Our Clients Say</h2>
          </div>
          
          <div v-if="testimonials && testimonials.length > 0" class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              v-for="(testimonial, index) in testimonials"
              :key="testimonial.id"
              class="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700"
              :style="getTestimonialStyle(index)"
            >
              <div class="flex items-center mb-4">
                <Icon 
                  v-for="star in testimonial.rating" 
                  :key="star" 
                  name="lucide:star" 
                  class="w-4 h-4 fill-yellow-400 text-yellow-400" 
                />
              </div>
              <p class="text-gray-600 dark:text-gray-300 mb-4 italic">
                "{{ testimonial.testimonial }}"
              </p>
              <div class="flex items-center">
                <div class="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-full flex items-center justify-center mr-3">
                  <span class="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {{ testimonial.clientName.charAt(0) }}
                  </span>
                </div>
                <div>
                  <p class="font-medium text-sm text-gray-900 dark:text-white">{{ testimonial.clientName }}</p>
                  <p v-if="testimonial.projectType" class="text-xs text-gray-500 dark:text-gray-400">{{ testimonial.projectType }} Project</p>
                </div>
              </div>
            </div>
          </div>
          
          <div v-else class="text-center py-16">
            <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <p class="mt-4 text-gray-600 dark:text-gray-300">Loading testimonials...</p>
          </div>
        </div>
      </section>

      <!-- Contact Section -->
      <section class="py-24 bg-white dark:bg-gray-900">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">Let's Create Together</h2>
            <p class="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Have a project in mind? Fill out the form below and one of our design experts will get back to you shortly.
            </p>
          </div>
          
          <div class="max-w-3xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Sample data - replace with your actual API calls
const featuredProjects = ref([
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
  }
])

const testimonials = ref([
  {
    id: 1,
    clientName: "Priya Sharma",
    projectType: "Residential",
    rating: 5,
    testimonial: "Shomli Interiors transformed our home beyond our expectations. The attention to detail and creative vision is outstanding."
  },
  {
    id: 2,
    clientName: "Rajesh Kumar",
    projectType: "Commercial",
    rating: 5,
    testimonial: "Professional, timely, and exceptional quality. Our office space now perfectly reflects our company culture."
  },
  {
    id: 3,
    clientName: "Anita Desai",
    projectType: "Residential",
    rating: 5,
    testimonial: "Working with Shomli was a delightful experience. They listened to our needs and delivered a beautiful space."
  }
])

const services = [
  {
    icon: "lucide:home",
    title: "Residential Design",
    description: "Transform your home into a personalized sanctuary with our residential interior design services."
  },
  {
    icon: "lucide:building",
    title: "Commercial Spaces",
    description: "Create productive and inspiring work environments that reflect your brand identity."
  },
  {
    icon: "lucide:coffee",
    title: "Hospitality Design",
    description: "Design memorable experiences for restaurants, cafes, and hospitality venues."
  },
  {
    icon: "lucide:palette",
    title: "Design Consultation",
    description: "Expert advice and guidance to help you make the right design decisions for your space."
  }
]

// Animation styles
const heroStyle = ref({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: 'opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1), transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)'
})

const getProjectStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`
})

const getServiceStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`
})

const getTestimonialStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`
})

// Animate on mount
onMounted(() => {
  setTimeout(() => {
    heroStyle.value = {
      opacity: 1,
      transform: 'translateY(0)',
      transition: 'opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1), transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }, 300)
  
  // Animate sections as they come into view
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

// Meta tags
useHead({
  title: 'Shomli Interiors - Designing Dreams, Building Reality',
  meta: [
    {
      name: 'description',
      content: 'Transform your vision into beautifully crafted spaces. From cozy homes to modern offices, Shomli Interiors creates environments that inspire.'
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