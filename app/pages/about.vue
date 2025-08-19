<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-slate-900">
    <!-- Hero Section -->
    <section class="relative overflow-hidden pt-20 pb-32">
      <div class="absolute inset-0 bg-black"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-left">
          <h1 class="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
            <span class="bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 dark:from-white dark:via-blue-200 dark:to-indigo-200 bg-clip-text text-transparent">
              About Shomli
            </span>
            <span class="block text-4xl md:text-6xl mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
              Interiors
            </span>
          </h1>
          <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Crafting extraordinary spaces through innovative design, sustainable practices, and unwavering attention to detail.
          </p>
        </div>
      </div>
    </section>

    <!-- Company Story -->
    <section class="py-24 bg-white dark:bg-gray-800/50">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our Story
          </h2>
          <div class="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-8"></div>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div class="space-y-8">
            <div class="relative">
              <div class="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>
              <p class="text-lg text-gray-600 dark:text-gray-300 leading-relaxed pl-8">
                Founded in 2020, Shomli Interiors emerged from a simple yet powerful vision: to transform ordinary spaces into extraordinary experiences that reflect the soul of those who inhabit them.
              </p>
            </div>
            
            <div class="relative">
              <div class="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-indigo-600 to-purple-600 rounded-full"></div>
              <p class="text-lg text-gray-600 dark:text-gray-300 leading-relaxed pl-8">
                What began as a passionate pursuit has blossomed into a full-service interior design firm, specializing in residential, commercial, and hospitality spaces across India.
              </p>
            </div>
            
            <div class="relative">
              <div class="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-purple-600 to-pink-600 rounded-full"></div>
              <p class="text-lg text-gray-600 dark:text-gray-300 leading-relaxed pl-8">
                Our multidisciplinary team of designers and architects collaborates intimately with each client, weaving together their dreams, lifestyle, and functional needs into spaces that are both stunning and sustainable.
              </p>
            </div>
          </div>
          
          <div class="relative">
            <div class="aspect-square bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&h=800&auto=format&fit=crop" 
                alt="Interior design workspace"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full opacity-20"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission, Vision, Values -->
    <section class="py-24 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-20">
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            What Drives Us
          </h2>
          <div class="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto"></div>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(item, index) in missionItems"
            :key="item.title"
            class="group relative"
          >
            <div class="absolute inset-0 bg-gradient-to-br from-white to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-500 transform group-hover:-translate-y-2"></div>
            <div class="relative p-10 h-full flex flex-col">
              <div class="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                <Icon :name="item.icon" class="w-8 h-8 text-white" />
              </div>
              <h3 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white text-center">
                {{ item.title }}
              </h3>
              <p class="text-gray-600 dark:text-gray-300 leading-relaxed flex-grow text-center">
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="py-24 bg-white dark:bg-gray-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-20">
          <h2 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Meet Our Visionaries
          </h2>
          <div class="w-24 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto mb-8"></div>
          <p class="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Our diverse collective of designers, architects, and project managers brings together decades of experience and an unwavering passion for creating spaces that inspire.
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div
            v-for="(member, index) in teamMembers"
            :key="member.name"
            class="group text-center"
          >
            <div class="relative mb-8">
              <div class="w-40 h-40 mx-auto rounded-full overflow-hidden ring-4 ring-gray-100 dark:ring-gray-600 group-hover:ring-blue-400 dark:group-hover:ring-blue-500 transition-all duration-500 shadow-xl">
                <img
                  :src="member.image"
                  :alt="member.name"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div class="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                <Icon name="lucide:star" class="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 class="text-xl font-bold mb-2 text-gray-900 dark:text-white">
              {{ member.name }}
            </h3>
            <p class="text-blue-600 dark:text-blue-400 font-medium">
              {{ member.role }}
            </p>
            <p class="text-gray-600 dark:text-gray-300 text-sm mt-2">
              {{ member.bio }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-24 bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden">
      <div class="absolute inset-0 bg-black/10"></div>
      <div class="absolute top-0 left-0 w-full h-full opacity-10">
        <div class="absolute top-10 left-10 w-32 h-32 border border-white/30 rounded-full"></div>
        <div class="absolute bottom-20 right-20 w-48 h-48 border border-white/20 rounded-full"></div>
        <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white/10 rounded-full"></div>
      </div>
      
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Impact in Numbers
          </h2>
          <p class="text-xl text-blue-100 max-w-2xl mx-auto">
            Every project tells a story of transformation, innovation, and client satisfaction.
          </p>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div
            v-for="(stat, index) in stats"
            :key="stat.label"
            class="text-center group"
          >
            <div class="text-4xl md:text-6xl font-bold text-white mb-4 group-hover:scale-110 transition-transform duration-300">
              {{ stat.number }}
            </div>
            <div class="text-blue-100 font-medium uppercase tracking-wide text-sm">
              {{ stat.label }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="py-24 bg-white dark:bg-gray-800">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-8">
          Ready to Transform Your Space?
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-300 mb-12 leading-relaxed">
          Let's bring your vision to life with our expertise, creativity, and commitment to excellence.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink
            to="/contact"
            class="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Start Your Project
            <Icon name="lucide:arrow-right" class="ml-2 w-5 h-5" />
          </NuxtLink>
          <NuxtLink
            to="/portfolio"
            class="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-gray-900 dark:text-white border-2 border-gray-900 dark:border-white rounded-xl hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-all duration-300"
          >
            View Our Work
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// SEO and Meta
useHead({
  title: 'About Us - Shomli Interiors | Premium Interior Design in India',
  meta: [
    {
      name: 'description',
      content: 'Learn about Shomli Interiors - India\'s premier interior design firm. Discover our mission, meet our expert team, and see how we transform spaces through innovative design since 2020.'
    },
    {
      property: 'og:title',
      content: 'About Shomli Interiors - Premium Interior Design Company'
    },
    {
      property: 'og:description', 
      content: 'Creating extraordinary spaces through innovative design and sustainable practices. Meet our team of expert designers and architects.'
    },
    {
      property: 'og:type',
      content: 'website'
    }
  ]
})

// Data
const missionItems = [
  {
    title: "Our Mission",
    icon: "lucide:target",
    description: "To create inspiring, functional, and sustainable interior spaces that enhance the quality of life for our clients while reflecting their unique personality and vision through innovative design solutions."
  },
  {
    title: "Our Vision", 
    icon: "lucide:eye",
    description: "To be India's most trusted and innovative interior design firm, recognized for our exceptional craftsmanship, sustainable practices, and unwavering commitment to client satisfaction and design excellence."
  },
  {
    title: "Our Values",
    icon: "lucide:heart",
    description: "Integrity, creativity, sustainability, and client-centricity form the foundation of everything we do. We believe in transparent communication, ethical practices, and delivering uncompromising excellence."
  }
]

const teamMembers = [
  {
    name: "Priya Sharma",
    role: "Founder & Principal Designer",
    bio: "15+ years of experience in luxury interior design with a passion for sustainable living.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&h=300&auto=format&fit=crop&crop=face"
  },
  {
    name: "Rajesh Kumar", 
    role: "Senior Architect",
    bio: "Award-winning architect specializing in contemporary residential and commercial spaces.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&h=300&auto=format&fit=crop&crop=face"
  },
  {
    name: "Anita Desai",
    role: "Lead Interior Designer", 
    bio: "Expert in color theory and spatial design with a focus on wellness-centered environments.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&h=300&auto=format&fit=crop&crop=face"
  }
]

const stats = [
  { number: "500+", label: "Projects Completed" },
  { number: "4+", label: "Years Experience" },
  { number: "50+", label: "Team Members" },
  { number: "98%", label: "Client Satisfaction" }
]
</script>

<style scoped>
.bg-clip-text {
  -webkit-background-clip: text;
  background-clip: text;
}
</style>