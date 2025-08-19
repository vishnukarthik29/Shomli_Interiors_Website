<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Hero Section -->
    <section class="bg-gray-900 text-white py-16">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-4">Site Map</h1>
          <p class="text-xl text-gray-300">
            Navigate through all pages and sections of our website
          </p>
        </div>
      </div>
    </section>

    <!-- Content Section -->
    <section class="py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <!-- Main Pages -->
          <div class="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <Icon name="lucide:home" class="w-6 h-6 text-blue-500 mr-3" />
              <h2 class="text-xl font-bold text-gray-900">Main Pages</h2>
            </div>
            <ul class="space-y-3">
              <li>
                <NuxtLink 
                  to="/" 
                  class="flex items-center text-gray-600 hover:text-blue-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Home
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/about" 
                  class="flex items-center text-gray-600 hover:text-blue-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  About Us
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/portfolio" 
                  class="flex items-center text-gray-600 hover:text-blue-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Portfolio
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/contact" 
                  class="flex items-center text-gray-600 hover:text-blue-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Contact
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/blog" 
                  class="flex items-center text-gray-600 hover:text-blue-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Blog
                </NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Services -->
          <div class="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <Icon name="lucide:briefcase" class="w-6 h-6 text-green-500 mr-3" />
              <h2 class="text-xl font-bold text-gray-900">Our Services</h2>
            </div>
            <ul class="space-y-3">
              <li>
                <NuxtLink 
                  to="/services/residential" 
                  class="flex items-center text-gray-600 hover:text-green-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Residential Design
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/services/commercial" 
                  class="flex items-center text-gray-600 hover:text-green-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Commercial Spaces
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/services/hospitality" 
                  class="flex items-center text-gray-600 hover:text-green-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Hospitality Design
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/services/consultation" 
                  class="flex items-center text-gray-600 hover:text-green-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Design Consultation
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/services/project-management" 
                  class="flex items-center text-gray-600 hover:text-green-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Project Management
                </NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Portfolio Categories -->
          <div class="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <Icon name="lucide:image" class="w-6 h-6 text-purple-500 mr-3" />
              <h2 class="text-xl font-bold text-gray-900">Portfolio</h2>
            </div>
            <ul class="space-y-3">
              <li>
                <NuxtLink 
                  to="/portfolio/residential" 
                  class="flex items-center text-gray-600 hover:text-purple-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Residential Projects
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/portfolio/commercial" 
                  class="flex items-center text-gray-600 hover:text-purple-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Commercial Projects
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/portfolio/hospitality" 
                  class="flex items-center text-gray-600 hover:text-purple-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Hospitality Projects
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/portfolio/before-after" 
                  class="flex items-center text-gray-600 hover:text-purple-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Before & After
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/portfolio/testimonials" 
                  class="flex items-center text-gray-600 hover:text-purple-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Client Testimonials
                </NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Blog Categories -->
          <div class="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <Icon name="lucide:pen-tool" class="w-6 h-6 text-orange-500 mr-3" />
              <h2 class="text-xl font-bold text-gray-900">Blog</h2>
            </div>
            <ul class="space-y-3">
              <li>
                <NuxtLink 
                  to="/blog/design-tips" 
                  class="flex items-center text-gray-600 hover:text-orange-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Design Tips
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/blog/trends" 
                  class="flex items-center text-gray-600 hover:text-orange-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Latest Trends
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/blog/case-studies" 
                  class="flex items-center text-gray-600 hover:text-orange-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Case Studies
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/blog/diy-guides" 
                  class="flex items-center text-gray-600 hover:text-orange-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  DIY Guides
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/blog/sustainability" 
                  class="flex items-center text-gray-600 hover:text-orange-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Sustainable Design
                </NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Resources -->
          <div class="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <Icon name="lucide:book" class="w-6 h-6 text-indigo-500 mr-3" />
              <h2 class="text-xl font-bold text-gray-900">Resources</h2>
            </div>
            <ul class="space-y-3">
              <li>
                <NuxtLink 
                  to="/resources/design-process" 
                  class="flex items-center text-gray-600 hover:text-indigo-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Our Design Process
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/resources/faq" 
                  class="flex items-center text-gray-600 hover:text-indigo-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  FAQ
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/resources/inspiration-gallery" 
                  class="flex items-center text-gray-600 hover:text-indigo-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Inspiration Gallery
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/resources/style-guide" 
                  class="flex items-center text-gray-600 hover:text-indigo-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Style Guide
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/resources/downloads" 
                  class="flex items-center text-gray-600 hover:text-indigo-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Downloads
                </NuxtLink>
              </li>
            </ul>
          </div>

          <!-- Legal & Support -->
          <div class="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <div class="flex items-center mb-4">
              <Icon name="lucide:shield" class="w-6 h-6 text-red-500 mr-3" />
              <h2 class="text-xl font-bold text-gray-900">Legal & Support</h2>
            </div>
            <ul class="space-y-3">
              <li>
                <NuxtLink 
                  to="/privacy" 
                  class="flex items-center text-gray-600 hover:text-red-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Privacy Policy
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/terms" 
                  class="flex items-center text-gray-600 hover:text-red-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Terms of Service
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/support" 
                  class="flex items-center text-gray-600 hover:text-red-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Support Center
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/accessibility" 
                  class="flex items-center text-gray-600 hover:text-red-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Accessibility
                </NuxtLink>
              </li>
              <li>
                <NuxtLink 
                  to="/sitemap" 
                  class="flex items-center text-gray-600 hover:text-red-600 transition-colors duration-200 group"
                >
                  <Icon name="lucide:chevron-right" class="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Sitemap
                </NuxtLink>
              </li>
            </ul>
          </div>

        </div>

        <!-- Quick Stats -->
        <div class="mt-16">
          <div class="bg-white rounded-lg shadow-sm p-8">
            <h2 class="text-2xl font-bold text-gray-900 mb-8 text-center">Website Overview</h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div class="text-center">
                <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="lucide:file-text" class="w-8 h-8 text-blue-600" />
                </div>
                <div class="text-2xl font-bold text-gray-900 mb-1">{{ totalPages }}</div>
                <div class="text-sm text-gray-600">Total Pages</div>
              </div>
              <div class="text-center">
                <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="lucide:briefcase" class="w-8 h-8 text-green-600" />
                </div>
                <div class="text-2xl font-bold text-gray-900 mb-1">5</div>
                <div class="text-sm text-gray-600">Services</div>
              </div>
              <div class="text-center">
                <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="lucide:image" class="w-8 h-8 text-purple-600" />
                </div>
                <div class="text-2xl font-bold text-gray-900 mb-1">5</div>
                <div class="text-sm text-gray-600">Portfolio Categories</div>
              </div>
              <div class="text-center">
                <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="lucide:pen-tool" class="w-8 h-8 text-orange-600" />
                </div>
                <div class="text-2xl font-bold text-gray-900 mb-1">5</div>
                <div class="text-sm text-gray-600">Blog Categories</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Search Helper -->
        <div class="mt-12">
          <div class="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-center text-white">
            <Icon name="lucide:search" class="w-12 h-12 mx-auto mb-4 opacity-80" />
            <h3 class="text-xl font-bold mb-2">Looking for something specific?</h3>
            <p class="text-blue-100 mb-6">
              Can't find what you're looking for? Use our search feature or contact us directly.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <NuxtLink 
                to="/search" 
                class="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Search Website
              </NuxtLink>
              <NuxtLink 
                to="/contact" 
                class="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                Contact Us
              </NuxtLink>
            </div>
          </div>
        </div>

      </div>
    </section>
  </div>
</template>

<script setup>
// Page metadata
useHead({
  title: 'Sitemap - Shomli Interiors',
  meta: [
    { 
      name: 'description', 
      content: 'Comprehensive sitemap for Shomli Interiors website. Find all pages, services, portfolio categories, and resources in one place.' 
    },
    { name: 'keywords', content: 'sitemap, website navigation, Shomli Interiors, page directory' }
  ]
})

// Calculate total pages (rough estimate)
// const totalPages = computed(() => {
//   return 30+ // Base pages + dynamic content
// })
</script>

<style scoped>
/* Smooth scroll behavior */
html {
  scroll-behavior: smooth;
}

/* Custom animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.bg-white {
  animation: fadeInUp 0.6s ease-out;
}

/* Stagger animation for cards */
.bg-white:nth-child(1) { animation-delay: 0.1s; }
.bg-white:nth-child(2) { animation-delay: 0.2s; }
.bg-white:nth-child(3) { animation-delay: 0.3s; }
.bg-white:nth-child(4) { animation-delay: 0.4s; }
.bg-white:nth-child(5) { animation-delay: 0.5s; }
.bg-white:nth-child(6) { animation-delay: 0.6s; }

/* Hover effects */
.group:hover .group-hover\:opacity-100 {
  animation: fadeInUp 0.2s ease-out;
}
</style>