<template>
  <section 
    class="relative flex flex-col items-center justify-center text-center px-4 py-20 md:py-32 overflow-hidden min-h-screen"
    :style="heroStyle"
  >
    <!-- Background Swiper -->
    <div class="absolute inset-0 z-0">
      <Swiper
        :modules="swiperModules"
        :slides-per-view="1"
        :space-between="0"
        :autoplay="{
          delay: 5000,
          disableOnInteraction: false,
        }"
        :loop="true"
        :effect="'fade'"
        :fade-effect="{ crossFade: true }"
        class="w-full h-full hero-swiper"
      >
        <SwiperSlide
          v-for="(image, index) in heroImages"
          :key="index"
          class="relative"
        >
          <div class="w-full h-full relative overflow-hidden">
            <img
              :src="image.url"
              :alt="image.alt"
              class="w-full h-full object-cover zoom-image"
            />
            <!-- Elegant dark overlay -->
            <div class="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70 z-10"></div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>

    <!-- Hero Content - Hummingtree Style -->
    <div class="relative z-20 max-w-5xl mx-auto space-y-8">
      <!-- Award Badge Section -->
      <div class="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20">
        <div class="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
          <Icon name="lucide:award" class="w-4 h-4 text-white" />
        </div>
        <span class="text-white/90 text-sm font-medium tracking-wide uppercase">Award-Winning Design Studio</span>
      </div>

      <!-- Main Headline -->
      <div class="space-y-4">
        <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
          <span class="block">INSPIRING YOUR</span>
          <span class="block bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            SPACE
          </span>
        </h1>
        
        <!-- Subtitle with emphasis -->
        <div class="space-y-2">
          <p class="text-lg md:text-xl text-white/80 font-light tracking-wide uppercase">
            Architecture & Interior Design Studio Since 2020
          </p>
          <div class="w-24 h-0.5 bg-gradient-to-r from-white/60 to-transparent mx-auto"></div>
        </div>
      </div>

      <!-- Description -->
      <p class="max-w-2xl mx-auto text-lg md:text-xl text-white/90 leading-relaxed">
        Shomli Interiors transforms your vision into beautifully crafted spaces. 
        From cozy homes to modern offices, we create environments that inspire and elevate your everyday.
      </p>
      
      <!-- CTA Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
        <NuxtLink
          to="#portfolio"
          class="group inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:bg-gray-100 hover:scale-105"
        >
          <span>View Our Work</span>
          <Icon name="lucide:arrow-right" class="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </NuxtLink>
        
        <NuxtLink
          to="#contact"
          class="group inline-flex items-center gap-3 border-2 border-white/30 text-white px-8 py-4 rounded-sm font-semibold tracking-wide uppercase transition-all duration-300 hover:bg-white hover:text-black backdrop-blur-sm"
        >
          <span>Start Project</span>
          <Icon name="lucide:plus" class="w-4 h-4" />
        </NuxtLink>
      </div>

      <!-- Awards/Recognition Strip -->
      <div class="pt-12">
        <div class="flex flex-wrap justify-center items-center gap-6 opacity-80">
          <div class="text-white/70 text-sm font-medium">FEATURED IN:</div>
          <div class="flex items-center gap-6 text-white/60">
            <span class="text-xs tracking-widest">ARCHITECTURAL DIGEST</span>
            <span class="w-px h-4 bg-white/30"></span>
            <span class="text-xs tracking-widest">DESIGN WEEKLY</span>
            <span class="w-px h-4 bg-white/30"></span>
            <span class="text-xs tracking-widest">INTERIOR TRENDS</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <NuxtLink
      to="#about"
      class="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce cursor-pointer group"
    >
      <div class="flex flex-col items-center gap-2">
        <span class="text-white/70 text-xs uppercase tracking-widest">Explore</span>
        <Icon name="lucide:chevron-down" class="w-5 h-5 text-white/70 transition-colors group-hover:text-white" />
      </div>
    </NuxtLink>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/autoplay'
import 'swiper/css/effect-fade'

// Swiper modules
const swiperModules = [Autoplay, EffectFade]

// Hero background images - curated for architecture/interior design
const heroImages = [
  {
    url: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80",
    alt: "Modern minimalist living room with elegant furniture"
  },
  {
    url: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1920&q=80",
    alt: "Contemporary kitchen design with clean lines"
  },
  {
    url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1920&q=80",
    alt: "Luxurious bedroom interior design"
  },
  {
    url: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1920&q=80",
    alt: "Stylish dining room with modern aesthetics"
  },
  {
    url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80",
    alt: "Professional office workspace design"
  }
]

// Animation styles
const heroStyle = ref({
  opacity: 0,
  transform: 'translateY(30px)',
  transition: 'opacity 1s cubic-bezier(0.4, 0, 0.2, 1), transform 1s cubic-bezier(0.4, 0, 0.2, 1)'
})

// Animate on mount
onMounted(() => {
  setTimeout(() => {
    heroStyle.value = {
      opacity: 1,
      transform: 'translateY(0)',
      transition: 'opacity 1s cubic-bezier(0.4, 0, 0.2, 1), transform 1s cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }, 200)
})
</script>

<style scoped>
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

/* Subtle zoom effect for images */
.zoom-image {
  transition: transform 12s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  transform-origin: center center;
}

/* Continuous subtle zoom animation for active slide */
:deep(.swiper-slide-active) .zoom-image {
  animation: subtleZoom 12s ease-in-out infinite alternate;
}

/* Keyframes for subtle zoom effect */
@keyframes subtleZoom {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.08);
  }
}

/* Custom gradient text effect */
.bg-clip-text {
  -webkit-background-clip: text;
  background-clip: text;
}

/* Backdrop blur support */
.backdrop-blur-sm {
  backdrop-filter: blur(4px);
}

/* Enhanced button hover effects */
.group:hover .group-hover\:translate-x-1 {
  transform: translateX(0.25rem);
}

.group:hover .group-hover\:scale-105 {
  transform: scale(1.05);
}

/* Responsive typography adjustments */
@media (max-width: 640px) {
  h1 {
    font-size: 2.5rem;
    line-height: 1.1;
  }
}

/* Custom scrollbar for better aesthetics */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}
</style>