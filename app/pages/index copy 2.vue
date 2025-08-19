<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <main>
      <!-- Hero Section with Swiper -->
      <section 
        class="relative flex flex-col items-center justify-center text-center px-4 py-32 md:py-48 overflow-hidden"
        :style="heroStyle"
      >
        <!-- Background Swiper -->
        <div class="absolute inset-0 z-0">
          <Swiper
            :modules="swiperModules"
            :slides-per-view="1"
            :space-between="0"
            :autoplay="{
              delay: 4000,
              disableOnInteraction: false,
            }"
            :loop="true"
            :effect="'fade'"
            :fade-effect="{ crossFade: true }"
            :zoom="true"
            class="w-full h-full hero-swiper"
          >
            <SwiperSlide
              v-for="(image, index) in heroImages"
              :key="index"
              class="relative"
            >
              <div class="swiper-zoom-container w-full h-full relative overflow-hidden">
                <img
                  :src="image.url"
                  :alt="image.alt"
                  class="w-full h-full object-cover zoom-image"
                />
                <!-- Dark overlay for better text readability -->
                <div class="absolute inset-0 bg-black/40 z-10"></div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        <!-- Hero Content -->
        <div class="relative z-20 max-w-6xl mx-auto">
          <h1 class="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-lg">
            Designing Dreams, Building Reality.
          </h1>
          <p class="mt-6 max-w-2xl mx-auto text-lg text-white/90 drop-shadow-md">
            Shomli Interiors transforms your vision into beautifully crafted spaces. From cozy homes to modern offices, we create environments that inspire.
          </p>
          <NuxtLink to="/portfolio">
            <button class="mt-8 inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg backdrop-blur-sm">
              Explore Our Work 
              <Icon name="lucide:arrow-right" class="w-5 h-5" />
            </button>
          </NuxtLink>
        </div>

        <!-- Scroll indicator -->
        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
          <Icon name="lucide:chevron-down" class="w-6 h-6 text-white/70" />
        </div>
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
            <form @submit.prevent="submitForm" class="space-y-6 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label for="name" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    id="name"
                    v-model="contactForm.name"
                    type="text"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    v-model="contactForm.email"
                    type="email"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label for="phone" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    v-model="contactForm.phone"
                    type="tel"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label for="projectType" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    v-model="contactForm.projectType"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors"
                  >
                    <option value="">Select project type</option>
                    <option value="residential">Residential Design</option>
                    <option value="commercial">Commercial Space</option>
                    <option value="hospitality">Hospitality Design</option>
                    <option value="consultation">Design Consultation</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label for="budget" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Budget Range
                </label>
                <select
                  id="budget"
                  v-model="contactForm.budget"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors"
                >
                  <option value="">Select budget range</option>
                  <option value="under-5L">Under ₹5 Lakhs</option>
                  <option value="5L-10L">₹5 - 10 Lakhs</option>
                  <option value="10L-25L">₹10 - 25 Lakhs</option>
                  <option value="25L-50L">₹25 - 50 Lakhs</option>
                  <option value="above-50L">Above ₹50 Lakhs</option>
                </select>
              </div>

              <div>
                <label for="message" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Project Details *
                </label>
                <textarea
                  id="message"
                  v-model="contactForm.message"
                  required
                  rows="5"
                  class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-colors resize-vertical"
                  placeholder="Tell us about your project, timeline, specific requirements, and any other details that would help us understand your vision..."
                ></textarea>
              </div>

              <div class="flex items-center">
                <input
                  id="newsletter"
                  v-model="contactForm.newsletter"
                  type="checkbox"
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                />
                <label for="newsletter" class="ml-2 text-sm text-gray-600 dark:text-gray-300">
                  Subscribe to our newsletter for design tips and project updates
                </label>
              </div>

              <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-4 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg disabled:transform-none disabled:hover:shadow-none flex items-center justify-center gap-2"
              >
                <span v-if="!isSubmitting">Send Message</span>
                <span v-else>Sending...</span>
                <Icon 
                  :name="isSubmitting ? 'lucide:loader-2' : 'lucide:send'" 
                  :class="['w-5 h-5', isSubmitting ? 'animate-spin' : '']" 
                />
              </button>

              <!-- Success/Error Messages -->
              <div v-if="formMessage" class="text-center p-4 rounded-lg" :class="formMessage.type === 'success' ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400'">
                {{ formMessage.text }}
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, EffectFade, Zoom } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/autoplay'
import 'swiper/css/effect-fade'
import 'swiper/css/zoom'

// Swiper modules - Added Zoom module
const swiperModules = [Autoplay, EffectFade, Zoom]

// Hero background images - interior design related
const heroImages = [
  {
    url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80",
    alt: "Modern living room with elegant furniture"
  },
  {
    url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&q=80",
    alt: "Contemporary kitchen design"
  },
  {
    url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1920&q=80",
    alt: "Luxurious bedroom interior"
  },
  {
    url: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1920&q=80",
    alt: "Stylish dining room setup"
  },
  {
    url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80",
    alt: "Modern office workspace"
  }
]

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

// Contact form data and handling
const contactForm = ref({
  name: '',
  email: '',
  phone: '',
  projectType: '',
  budget: '',
  message: '',
  newsletter: false
})

const isSubmitting = ref(false)
const formMessage = ref(null)

const submitForm = async () => {
  isSubmitting.value = true
  formMessage.value = null
  
  try {
    // Simulate form submission - replace with your actual API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Reset form on success
    contactForm.value = {
      name: '',
      email: '',
      phone: '',
      projectType: '',
      budget: '',
      message: '',
      newsletter: false
    }
    
    formMessage.value = {
      type: 'success',
      text: 'Thank you for your message! We\'ll get back to you within 24 hours.'
    }
    
    // Clear success message after 5 seconds
    setTimeout(() => {
      formMessage.value = null
    }, 5000)
    
  } catch (error) {
    formMessage.value = {
      type: 'error',
      text: 'Sorry, there was an error sending your message. Please try again.'
    }
  } finally {
    isSubmitting.value = false
  }
}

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
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.bg-clip-text {
  -webkit-background-clip: text;
  background-clip: text;
}

/* Custom swiper styles */
:deep(.swiper) {
  width: 100%;
  height: 100%;
}

:deep(.swiper-slide) {
  width: 100%;
  height: 100%;
}

/* Hero Swiper specific styles */
.hero-swiper :deep(.swiper-slide) {
  cursor: pointer;
}

/* Zoom effect for images */
.zoom-image {
  transition: transform 8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  transform-origin: center center;
}

/* Continuous zoom animation for active slide */
:deep(.swiper-slide-active) .zoom-image {
  animation: continuousZoom 8s ease-in-out infinite alternate;
}

/* Keyframes for continuous zoom effect */
@keyframes continuousZoom {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.15);
  }
}

/* Alternative: Ken Burns effect (pan + zoom) */
@keyframes kenBurns {
  0% {
    transform: scale(1) translate(0, 0);
  }
  25% {
    transform: scale(1.05) translate(-2%, -1%);
  }
  50% {
    transform: scale(1.1) translate(1%, -2%);
  }
  75% {
    transform: scale(1.08) translate(-1%, 1%);
  }
  100% {
    transform: scale(1.12) translate(2%, -1%);
  }
}

/* Apply Ken Burns effect (uncomment to use instead of continuousZoom) */
/*
:deep(.swiper-slide-active) .zoom-image {
  animation: kenBurns 8s ease-in-out infinite;
}
*/

/* Hover zoom effect for manual control */
.hero-swiper:hover :deep(.swiper-slide-active) .zoom-image {
  transform: scale(1.2);
  transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

/* Zoom container styles - Show full image without black background */
:deep(.swiper-zoom-container) {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

/* Enhanced overlay for better text readability during zoom */
:deep(.swiper-slide-active) .bg-black\/40 {
  background: rgba(0, 0, 0, 0.5);
  transition: background 0.3s ease;
}
</style>