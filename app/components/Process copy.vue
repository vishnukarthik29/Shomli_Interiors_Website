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
      <div class="relative mb-3">
        <!-- Connection Line -->
        <div class="absolute xl:top-[55%] lg:top-[50%] left-0 right-0 h-0.5 bg-gradient-to-r from-[#4ad1a4] via-[#843e8f] to-[#e91e63] transform -translate-y-1/2 hidden lg:block"></div>
        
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
              <p class="text-gray-600 text-sm leading-relaxed mb-6">
                {{ step.description }}
              </p>
            </div>
            
            <!-- Mobile Image (shown only on mobile) -->
            <div v-if="step.image" class="mt-6 lg:hidden">
              <div class="relative overflow-hidden rounded-xl shadow-md group-hover:shadow-xl transition-all duration-300">
                <img 
                  :src="step.image" 
                  :alt="step.title"
                  class="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <!-- Image Overlay -->
                <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <!-- Image Label -->
                <div class="absolute bottom-0 left-0 right-0 p-3 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p class="text-sm font-medium">{{ step.title }}</p>
                </div>
              </div>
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
      
      <!-- Desktop Images Row (shown only on large screens) -->
      <div class="hidden lg:block">
        <div class="grid grid-cols-5 gap-6">
          <div
            v-for="(step, index) in processSteps"
            :key="`image-${step.title}`"
            class="group"
            :style="getImageStyle(index)"
          >
            <div v-if="step.image" class="relative overflow-hidden rounded-xl shadow-md group-hover:shadow-xl transition-all duration-300">
              <img 
                :src="step.image" 
                :alt="step.title"
                class="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <!-- Image Overlay -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <!-- Image Label -->
              <div class="absolute bottom-0 left-0 right-0 p-3 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p class="text-sm font-medium">{{ step.title }}</p>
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

// Props for customization
const props = defineProps({
  processStepsList: {
    type: Array,
    default: () => []
  },
  backgroundColor: {
    type: String,
    default: '#eadbc8'
  },
  title: {
    type: String,
    default: 'Our Process'
  },
  subtitle: {
    type: String,
    default: 'A seamless journey from vision to reality through our proven methodology'
  }
})

// Process Steps Data
const processSteps = ref(props.processStepsList.length > 0 ? props.processStepsList : [
  {
    title: "Discovery",
    description: "We understand your vision, location, dynamics, and functional needs through site visits and detailed discussions.",
    color: "#4ad1a4",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=240&fit=crop&crop=center"
  },
  {
    title: "Conceptualization", 
    description: "Moodboards, design direction, and zoning plans are developed to reflect your brand.",
    color: "#843e8f",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=240&fit=crop&crop=center"
  },
  {
    title: "Specification",
    description: "BOQ finalization with detailed specifications and material selections.",
    color: "#e91e63",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=240&fit=crop&crop=center"
  },
  {
    title: "Execution",
    description: "Our factory and on-site teams execute with precision and attention to detail.",
    color: "#4ad1a4",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=240&fit=crop&crop=center"
  },
  {
    title: "Handover",
    description: "Final walkthrough, styling, and quality checks lead to a smooth handover.",
    color: "#843e8f",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&h=240&fit=crop&crop=center"
  }
])

// Animation styles
const getStepStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(30px)',
  transition: `opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s, transform 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`
})

const getImageStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${(index * 0.1) + 0.8}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${(index * 0.1) + 0.8}s`
})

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
  
  // Animate images
  setTimeout(() => {
    const imageElements = document.querySelectorAll('[style*="translateY(20px)"]')
    imageElements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, index * 100)
    })
  }, 1200)
})
</script>