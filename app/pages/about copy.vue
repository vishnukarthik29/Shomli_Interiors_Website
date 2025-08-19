<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <main class="pt-20">
      <section 
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        :style="sectionStyle"
      >
        <div class="text-center mb-16">
          <h1 class="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent">
            About Shomli Interiors
          </h1>
          <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Creating exceptional spaces through innovative design and meticulous attention to detail.
          </p>
        </div>

        <!-- Company Story -->
        <section class="mb-24">
          <div class="max-w-4xl mx-auto">
            <h2 class="text-3xl font-bold tracking-tight mb-8 text-center text-gray-900 dark:text-white">Our Story</h2>
            <div class="space-y-6">
              <p class="text-center text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                Founded in 2020, Shomli Interiors has been at the forefront of transforming spaces across India.
                What started as a passion project has evolved into a full-service interior design firm,
                specializing in residential, commercial, and hospitality spaces.
              </p>
              <p class="text-center text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                Our team of experienced designers and architects work closely with clients to understand their vision,
                lifestyle, and functional needs, creating spaces that are not only beautiful but also practical and sustainable.
              </p>
            </div>
          </div>
        </section>

        <!-- Mission, Vision, Values -->
        <section class="mb-24">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              v-for="(item, index) in missionItems"
              :key="item.title"
              class="text-center p-8 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700 h-full"
              :style="getMissionStyle(index)"
            >
              <div class="w-12 h-12 mx-auto mb-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <Icon :name="item.icon" class="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{{ item.title }}</h3>
              <p class="text-gray-600 dark:text-gray-300">{{ item.description }}</p>
            </div>
          </div>
        </section>

        <!-- Team Section -->
        <section class="mb-24">
          <div class="text-center mb-16">
            <h2 class="text-3xl font-bold tracking-tight mb-4 text-gray-900 dark:text-white">Meet Our Team</h2>
            <p class="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our diverse team of designers, architects, and project managers brings together decades of experience
              and a shared passion for creating beautiful spaces.
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div
              v-for="(member, index) in teamMembers"
              :key="member.name"
              class="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700 group"
              :style="getTeamStyle(index)"
            >
              <div class="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-gray-100 dark:ring-gray-700 group-hover:ring-blue-200 dark:group-hover:ring-blue-800 transition-all duration-300">
                <img
                  :src="member.image"
                  :alt="member.name"
                  class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <h3 class="text-lg font-semibold mb-1 text-gray-900 dark:text-white">{{ member.name }}</h3>
              <p class="text-gray-600 dark:text-gray-300 text-sm">{{ member.role }}</p>
            </div>
          </div>
        </section>

        <!-- Stats Section -->
        <section class="mb-24 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 md:p-12">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold tracking-tight mb-4 text-gray-900 dark:text-white">Our Journey in Numbers</h2>
          </div>
          
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div
              v-for="(stat, index) in stats"
              :key="stat.label"
              class="text-center"
              :style="getStatStyle(index)"
            >
              <div class="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">{{ stat.number }}</div>
              <div class="text-gray-600 dark:text-gray-300 text-sm font-medium">{{ stat.label }}</div>
            </div>
          </div>
        </section>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Data
const missionItems = [
  {
    title: "Our Mission",
    icon: "lucide:target",
    description: "To create inspiring, functional, and sustainable interior spaces that enhance the quality of life for our clients while reflecting their unique personality and style."
  },
  {
    title: "Our Vision", 
    icon: "lucide:award",
    description: "To be India's most trusted interior design firm, known for our innovative designs, exceptional craftsmanship, and commitment to client satisfaction."
  },
  {
    title: "Our Values",
    icon: "lucide:heart",
    description: "Integrity, creativity, sustainability, and client-centricity guide everything we do. We believe in transparent communication and delivering excellence in every project."
  }
]

const teamMembers = [
  {
    name: "Priya Sharma",
    role: "Founder & Principal Designer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop&crop=face"
  },
  {
    name: "Rajesh Kumar", 
    role: "Senior Architect",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop&crop=face"
  },
  {
    name: "Anita Desai",
    role: "Interior Designer", 
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&h=200&auto=format&fit=crop&crop=face"
  }
]

const stats = [
  { number: "500+", label: "Projects Completed" },
  { number: "4+", label: "Years Experience" },
  { number: "15+", label: "Team Members" },
  { number: "98%", label: "Client Satisfaction" }
]

// Animation styles
const sectionStyle = ref({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
})

const getMissionStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${(index + 1) * 0.1}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${(index + 1) * 0.1}s`
})

const getTeamStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(20px)', 
  transition: `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`
})

const getStatStyle = (index) => ({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`
})

// Lifecycle
onMounted(() => {
  // Initial section animation
  setTimeout(() => {
    sectionStyle.value = {
      opacity: 1,
      transform: 'translateY(0)',
      transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }, 200)
  
  // Animate all other elements
  setTimeout(() => {
    const elements = document.querySelectorAll('[style*="translateY(20px)"]')
    elements.forEach((el, index) => {
      setTimeout(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, index * 50)
    })
  }, 400)
})

// Meta tags
useHead({
  title: 'About Us - Shomli Interiors',
  meta: [
    {
      name: 'description',
      content: 'Learn about Shomli Interiors - creating exceptional spaces through innovative design and meticulous attention to detail. Meet our team and discover our mission.'
    }
  ]
})
</script>

<style scoped>
.bg-clip-text {
  -webkit-background-clip: text;
  background-clip: text;
}
</style>    