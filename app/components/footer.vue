<template>
  <footer class="bg-black text-white">
    <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Company Info -->
        <div class="md:col-span-1">
          <h3 class="text-xl font-bold text-white mb-3">Shomli Interiors</h3>
          <p class="text-gray-300 text-sm leading-relaxed">
            Crafting beautiful spaces since 2023. We transform your vision into stunning reality.
          </p>
          
          <!-- Newsletter Signup -->
          <div class="mt-6">
            <h4 class="text-sm font-semibold text-white mb-2">Stay Updated</h4>
            <div class="flex">
              <input
                type="email"
                placeholder="Your email"
                class="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="button"
                class="px-4 py-2 bg-[#4ad1a4] text-white text-sm rounded-r-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <Icon name="lucide:send" class="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        
        <!-- Quick Links -->
        <div>
          <h4 class="font-semibold text-white mb-4">Quick Links</h4>
          <ul class="space-y-3">
            <li>
              <NuxtLink 
                to="/portfolio" 
                class="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center group"
              >
                <Icon name="lucide:chevron-right" class="w-3 h-3 mr-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                Portfolio
              </NuxtLink>
            </li>
            <li>
              <NuxtLink 
                to="/about" 
                class="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center group"
              >
                <Icon name="lucide:chevron-right" class="w-3 h-3 mr-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                About Us
              </NuxtLink>
            </li>
            <li>
              <NuxtLink 
                to="/contact" 
                class="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center group"
              >
                <Icon name="lucide:chevron-right" class="w-3 h-3 mr-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                Contact
              </NuxtLink>
            </li>
            <li>
              <NuxtLink 
                to="/blog" 
                class="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-center group"
              >
                <Icon name="lucide:chevron-right" class="w-3 h-3 mr-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                Blog
              </NuxtLink>
            </li>
          </ul>
        </div>
        
        <!-- Services -->
        <div>
          <h4 class="font-semibold text-white mb-4">Our Services</h4>
          <ul class="space-y-3">
            <li class="text-gray-300 text-sm">Residential Design</li>
            <li class="text-gray-300 text-sm">Commercial Spaces</li>
            <li class="text-gray-300 text-sm">Hospitality Design</li>
            <li class="text-gray-300 text-sm">Design Consultation</li>
          </ul>
        </div>
        
        <!-- Contact Info -->
        <div>
          <h4 class="font-semibold text-white mb-4">Get in Touch</h4>
          <div class="space-y-3">
            <div class="flex items-start gap-3">
              <Icon name="lucide:map-pin" class="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
              <p class="text-gray-300 text-sm">123 Design Lane<br>Mumbai, India 400001</p>
            </div>
            <div class="flex items-center gap-3">
              <Icon name="lucide:mail" class="w-4 h-4 text-blue-400 flex-shrink-0" />
              <a href="mailto:contact@shomli.com" class="text-gray-300 hover:text-white text-sm transition-colors duration-200">
                contact@shomli.com
              </a>
            </div>
            <div class="flex items-center gap-3">
              <Icon name="lucide:phone" class="w-4 h-4 text-blue-400 flex-shrink-0" />
              <a href="tel:+911234567890" class="text-gray-300 hover:text-white text-sm transition-colors duration-200">
                +91 123 456 7890
              </a>
            </div>
          </div>
          
          <!-- Social Links -->
          <div class="mt-6">
            <h5 class="text-sm font-semibold text-white mb-3">Follow Us</h5>
            <div class="flex gap-3">
              <a 
                href="https://twitter.com/shomliinteriors" 
                class="w-8 h-8 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-110"
                aria-label="Follow us on Twitter"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="lucide:twitter" class="w-4 h-4 text-gray-300 hover:text-white" />
              </a>
              <a 
                href="https://linkedin.com/company/shomliinteriors" 
                class="w-8 h-8 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-110"
                aria-label="Follow us on LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="lucide:linkedin" class="w-4 h-4 text-gray-300 hover:text-white" />
              </a>
              <a 
                href="https://instagram.com/shomliinteriors" 
                class="w-8 h-8 bg-gray-800 hover:bg-pink-600 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-110"
                aria-label="Follow us on Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="lucide:instagram" class="w-4 h-4 text-gray-300 hover:text-white" />
              </a>
              <a 
                href="https://facebook.com/shomliinteriors" 
                class="w-8 h-8 bg-gray-800 hover:bg-blue-700 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-110"
                aria-label="Follow us on Facebook"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="lucide:facebook" class="w-4 h-4 text-gray-300 hover:text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Bottom Section -->
      <div class="mt-12 pt-8 border-t border-gray-800">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="text-center md:text-left">
            <p class="text-gray-400 text-sm">
              © {{ currentYear }} Shomli Interiors Pvt Ltd. All Rights Reserved.
            </p>
          </div>
          
          <div class="flex flex-wrap justify-center md:justify-end gap-6">
            <NuxtLink to="/privacy" class="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Privacy Policy
            </NuxtLink>
            <NuxtLink to="/terms" class="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Terms of Service
            </NuxtLink>
            <NuxtLink to="/sitemap" class="text-gray-400 hover:text-white text-sm transition-colors duration-200">
              Sitemap
            </NuxtLink>
          </div>
        </div>
        
        <!-- Bottom Attribution -->
        <div class="mt-4 text-center">
          <p class="text-gray-500 text-xs">
            Designed with ❤️ for beautiful spaces
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>

<style scoped>
/* Custom hover animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.group:hover .group-hover\:opacity-100 {
  animation: fadeInUp 0.2s ease-out;
}
</style>