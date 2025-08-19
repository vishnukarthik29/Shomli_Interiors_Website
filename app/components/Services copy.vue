<template>
  <section class="py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-left mb-16">
        <h2 class="text-7xl font-bold tracking-tight text-black">Our Services</h2>
        <!-- <p class="mt-4 text-gray-600 dark:text-gray-300">Comprehensive solutions for every space.</p> -->
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          class="text-center p-6 bg-[#eadbc8] rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-[#843e8f] "
          :style="getServiceStyle(index)"
        >
          <div class="w-12 h-12 mx-auto mb-4 bg-[#708090] rounded-lg flex items-center justify-center">
            <Icon :name="service.icon" class="w-6 h-6 text-[#4ad1a4]" />
          </div>
          <h3 class="text-lg font-semibold mb-2 text-black">{{ service.title }}</h3>
          <p class="text-black text-sm">{{ service.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Props (optional - for passing services from parent)
const props = defineProps({
  servicesList: {
    type: Array,
    default: () => []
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

const getServiceStyle = (index) => ({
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