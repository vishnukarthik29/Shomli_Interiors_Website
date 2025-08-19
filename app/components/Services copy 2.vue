<template>
  <section class="py-24 bg-[#eadbc8]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-left mb-10">
        <h2 class="text-7xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
          Our Process
        </h2>
        <p class="mt-6 text-xl text-gray-600 max-w-3xl">
          A seamless journey from vision to reality through our proven methodology
        </p>
      </div>
      
      <!-- Process Steps -->
      <div class="relative mb-5">
        <!-- Connection Line -->
        <div class="absolute xl:top-[60%] lg:top-[55%] left-0 right-0 h-0.5 bg-gradient-to-r from-[#4ad1a4] via-[#843e8f] to-[#e91e63] transform -translate-y-1/2 hidden lg:block"></div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
          <div
            v-for="(step, index) in processSteps"
            :key="step.title"
            class="relative group"
            :style="getStepStyle(index)"
          >
            <!-- Step Number Circle -->
            <div class="relative mx-auto w-20 h-20 mb-6 lg:mb-8">
              <div 
                class="w-full h-full rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg transform group-hover:scale-110 transition-all duration-300"
                :style="{ backgroundColor: step.color }"
              >
                {{ index + 1 }}
              </div>
              <!-- Pulse Animation -->
              <div 
                class="absolute inset-0 rounded-full animate-ping opacity-20"
                :style="{ backgroundColor: step.color }"
              ></div>
            </div>
            
            <!-- Step Content -->
  
            <div class="text-center">
              <h3 class="text-xl font-bold mb-4 text-gray-900 group-hover:text-gray-700 transition-colors">
                {{ step.title }}
              </h3>
              <p class="text-gray-600 text-sm leading-relaxed">
                {{ step.description }}
              </p>
            </div>
            
            
            <!-- Arrow (for larger screens) -->
            <div 
              v-if="index < processSteps.length - 1" 
              class="hidden lg:block absolute top-10 -right-6 text-gray-300 transform group-hover:text-gray-400 transition-colors"
            >
              <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Services Grid -->
      <div class="mt-32">
        <div class="text-left mb-16">
          <h2 class="text-5xl font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Our Services
          </h2>
          <p class="mt-4 text-lg text-gray-600">Comprehensive solutions for every space</p>
        </div>
        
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

// Process Steps Data (from your image)
const processSteps = ref([
  {
    title: "Discovery",
    description: "We understand your vision, location, dynamics, and functional needs through site visits and detailed discussions.",
    color: "#4ad1a4"
  },
  {
    title: "Conceptualization", 
    description: "Moodboards, design direction, and zoning plans are developed to reflect your brand.",
    color: "#843e8f"
  },
  {
    title: "Specification",
    description: "BOQ finalization with detailed specifications and material selections.",
    color: "#e91e63"
  },
  {
    title: "Execution",
    description: "Our factory and on-site teams execute with precision and attention to detail.",
    color: "#4ad1a4"
  },
  {
    title: "Handover",
    description: "Final walkthrough, styling, and quality checks lead to a smooth handover.",
    color: "#843e8f"
  }
])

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
const getStepStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(30px)',
  transition: `opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s, transform 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`
})

const getServiceStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${(index * 0.1) + 1}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${(index * 0.1) + 1}s`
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
  // Animate process steps
  setTimeout(() => {
    const stepElements = document.querySelectorAll('[style*="translateY(30px)"]')
    stepElements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, index * 150)
    })
  }, 300)
  
  // Animate services
  setTimeout(() => {
    const serviceElements = document.querySelectorAll('[style*="translateY(20px)"]')
    serviceElements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1' 
        el.style.transform = 'translateY(0)'
      }, index * 100)
    })
  }, 1200)
})
</script>