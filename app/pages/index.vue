<template>
  <div class="min-h-screen bg-black">
    <main>
      <!-- Hero Section -->
      <Hero />

      <!-- Featured Projects -->
      <FeaturedProjects />

      <!-- Process -->
      <Process />

      <!-- Services -->
      <Services />

      <!-- Testimonials -->
      <Testimonials />

      <!-- Contact Section -->
      <ContactForm />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Hero from '~/components/Hero.vue'
import FeaturedProjects from '~/components/FeaturedProjects.vue'
import Process from '~/components/Process.vue'
import Services from '~/components/Services.vue'
import Testimonials from '~/components/Testimonials.vue'
import ContactForm from '~/components/ContactForm.vue'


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