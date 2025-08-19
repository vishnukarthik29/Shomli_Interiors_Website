<template>
  <section class="py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-left mb-16">
        <h2 class="font-playfair text-6xl tracking-tight text-white">
          {{ title }}
        </h2>
        <p class="mt-4 text-lg text-gray-600">{{ subtitle }}</p>
      </div>
      
      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          class="group relative overflow-hidden bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
          :style="getServiceStyle(index)"
        >
          <!-- Gradient Overlay -->
          <div class="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-300"
               :style="{ background: `linear-gradient(135deg, ${getServiceGradient(index)})` }">
          </div>
          
          <!-- Content -->
          <div class="relative p-8">
            <!-- Icon -->
            <div class="w-16 h-16 mx-auto mb-6 bg-gradient-to-br rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                 :style="{ background: `linear-gradient(135deg, ${getServiceGradient(index)})` }">
              <Icon :name="service.icon" class="w-8 h-8 text-white" />
            </div>
            
            <!-- Title -->
            <h3 class="text-xl font-bold mb-4 text-gray-900 text-center group-hover:text-gray-700 transition-colors">
              {{ service.title }}
            </h3>
            
            <!-- Description -->
            <p class="text-gray-600 text-sm leading-relaxed text-center">
              {{ service.description }}
            </p>
            
            <!-- Hover Effect Line -->
            <div class="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r group-hover:w-full transition-all duration-500"
                 :style="{ background: `linear-gradient(90deg, ${getServiceGradient(index)})` }">
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Props for customization
const props = defineProps({
  servicesList: {
    type: Array,
    default: () => []
  },
  title: {
    type: String,
    default: 'Sectors We Serve'
  },
  subtitle: {
    type: String,
    default: 'Comprehensive solutions for every space'
  },
  columns: {
    type: String,
    default: 'lg:grid-cols-4' // Can be changed to lg:grid-cols-3, lg:grid-cols-2, etc.
  }
})

// Services data
const services = ref(props.servicesList.length > 0 ? props.servicesList : [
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
])

// Animation styles
const getServiceStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`
})

// Color gradients for services
const getServiceGradient = (index) => {
  const gradients = [
    '#4ad1a4, #2dd4bf',
    '#843e8f, #a855f7', 
    '#e91e63, #f43f5e',
    '#3b82f6, #6366f1'
  ]
  return gradients[index % gradients.length]
}

// Animate on mount
onMounted(() => {
  setTimeout(() => {
    const serviceElements = document.querySelectorAll('[style*="translateY(20px)"]')
    serviceElements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1' 
        el.style.transform = 'translateY(0)'
      }, index * 100)
    })
  }, 300)
})
</script>