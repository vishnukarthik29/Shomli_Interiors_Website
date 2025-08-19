<template>
  <section class="py-24">
    <div class="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-6xl font-bold font-playfair tracking-tight text-gray-900 dark:text-white">What Our Clients Say</h2>
      </div>
      
      <div v-if="testimonials && testimonials.length > 0" class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="(testimonial, index) in testimonials"
          :key="testimonial.id"
          class="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700"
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
          <p class="text-black mb-4 font-nunito italic">
            "{{ testimonial.testimonial }}"
          </p>
          <div class="flex items-center">
            <div class="w-10 h-10 bg-[#eadbc8] rounded-full flex items-center justify-center mr-3">
              <span class="text-sm font-medium text-[#843f8f] ">
                {{ testimonial.clientName.charAt(0).toUpperCase() }}
              </span>
            </div>
            <div>
              <p class="font-medium font-CormorantGaramond text-sm text-black">{{ testimonial.clientName }}</p>
              <p v-if="testimonial.projectType" class="text-xs text-black">{{ testimonial.projectType }} Project</p>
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
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Props (optional - for passing testimonials from parent)
const props = defineProps({
  testimonialsList: {
    type: Array,
    default: () => []
  }
})

// Testimonials data
const testimonials = ref(props.testimonialsList.length > 0 ? props.testimonialsList : [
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

const getTestimonialStyle = (index) => ({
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