<template>
  <section 
    class="top-0 left-0relative flex flex-col items-center justify-center text-center px-4 py-32 md:py-48 overflow-hidden"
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
              class="w-full h-full object-none zoom-image"
            />
            <!-- Dark overlay for better text readability -->
            <div class=" bg-black/40 z-10"></div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>

    <!-- Hero Content -->
    <div class="relative z-20 max-w-6xl mx-auto">
      <h1 class="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-lg">
        Inspring Your Space
      </h1>
      <p class="mt-6 max-w-2xl mx-auto text-lg text-white/90 drop-shadow-md">
        Shomli Interiors transforms your vision into beautifully crafted spaces. From cozy homes to modern offices, we create environments that inspire.
      </p>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
      <Icon name="lucide:chevron-down" class="w-6 h-6 text-white/70" />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, EffectFade, Zoom } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/autoplay'
import 'swiper/css/effect-fade'
import 'swiper/css/zoom'

// Swiper modules
const swiperModules = [Autoplay, EffectFade, Zoom]

// Hero background images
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

// Animation styles
const heroStyle = ref({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: 'opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1), transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)'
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

/* Hover zoom effect for manual control */
.hero-swiper:hover :deep(.swiper-slide-active) .zoom-image {
  transform: scale(1.2);
  transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

/* Zoom container styles */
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