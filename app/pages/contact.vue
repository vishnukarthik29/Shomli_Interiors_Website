<template>
  <div class="min-h-screen bg-white dark:bg-gray-900">
    <main class="pt-20">
      <section 
        class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
        :style="sectionStyle"
      >
        <div class="text-center mb-16">
          <h1 class="text-4xl md:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 dark:from-white dark:via-gray-200 dark:to-white bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p class="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Ready to transform your space? Get in touch with our design experts.
          </p>
        </div>
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <!-- Contact Form -->
          <div :style="formStyle">
            <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-8">
              <h2 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Send us a message</h2>
              
              <form @submit.prevent="submitForm" class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label for="firstName" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      First Name *
                    </label>
                    <input
                      id="firstName"
                      v-model="form.firstName"
                      type="text"
                      required
                      class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label for="lastName" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Last Name *
                    </label>
                    <input
                      id="lastName"
                      v-model="form.lastName"
                      type="text"
                      required
                      class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                      placeholder="Your last name"
                    />
                  </div>
                </div>

                <div>
                  <label for="email" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label for="phone" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    v-model="form.phone"
                    type="tel"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                    placeholder="+91 12345 67890"
                  />
                </div>

                <div>
                  <label for="projectType" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    v-model="form.projectType"
                    required
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                  >
                    <option value="">Select project type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="hospitality">Hospitality</option>
                    <option value="consultation">Design Consultation</option>
                  </select>
                </div>

                <div>
                  <label for="budget" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    v-model="form.budget"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors"
                  >
                    <option value="">Select budget range</option>
                    <option value="under-5lakh">Under ₹5 Lakh</option>
                    <option value="5-15lakh">₹5 - ₹15 Lakh</option>
                    <option value="15-30lakh">₹15 - ₹30 Lakh</option>
                    <option value="above-30lakh">Above ₹30 Lakh</option>
                  </select>
                </div>

                <div>
                  <label for="message" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Project Details *
                  </label>
                  <textarea
                    id="message"
                    v-model="form.message"
                    required
                    rows="4"
                    class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white transition-colors resize-none"
                    placeholder="Tell us about your project, timeline, and any specific requirements..."
                  />
                </div>

                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <span v-if="isSubmitting" class="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                  <span>{{ isSubmitting ? 'Sending...' : 'Send Message' }}</span>
                  <Icon v-if="!isSubmitting" name="lucide:send" class="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          <!-- Contact Information -->
          <div :style="infoStyle">
            <div class="space-y-8">
              <!-- Contact Info Cards -->
              <div class="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
                <h2 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Get in Touch</h2>
                
                <div class="space-y-6">
                  <div class="flex items-start gap-4">
                    <div class="w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="lucide:map-pin" class="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900 dark:text-white mb-1">Office Address</h3>
                      <p class="text-gray-600 dark:text-gray-300">123 Design Lane<br>Mumbai, Maharashtra 400001<br>India</p>
                    </div>
                  </div>

                  <div class="flex items-start gap-4">
                    <div class="w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="lucide:phone" class="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900 dark:text-white mb-1">Phone</h3>
                      <p class="text-gray-600 dark:text-gray-300">+91 123 456 7890</p>
                    </div>
                  </div>

                  <div class="flex items-start gap-4">
                    <div class="w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="lucide:mail" class="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900 dark:text-white mb-1">Email</h3>
                      <p class="text-gray-600 dark:text-gray-300">contact@shomli.com</p>
                    </div>
                  </div>

                  <div class="flex items-start gap-4">
                    <div class="w-10 h-10 bg-blue-600 dark:bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="lucide:clock" class="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900 dark:text-white mb-1">Business Hours</h3>
                      <p class="text-gray-600 dark:text-gray-300">Mon - Fri: 9:00 AM - 6:00 PM<br>Sat: 10:00 AM - 4:00 PM<br>Sun: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- FAQ Section -->
              <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-8">
                <h3 class="text-xl font-bold mb-6 text-gray-900 dark:text-white">Quick Questions?</h3>
                
                <div class="space-y-4">
                  <div v-for="(faq, index) in faqs" :key="index">
                    <button
                      @click="toggleFaq(index)"
                      class="w-full text-left font-medium text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {{ faq.question }}
                    </button>
                    <div v-if="openFaq === index" class="mt-2 text-gray-600 dark:text-gray-300 text-sm">
                      {{ faq.answer }}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// Form data
const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  projectType: '',
  budget: '',
  message: ''
})

const isSubmitting = ref(false)
const openFaq = ref(null)

// FAQ data
const faqs = [
  {
    question: "What's your typical project timeline?",
    answer: "Most residential projects take 6-12 weeks, while commercial projects can take 3-6 months depending on scope and complexity."
  },
  {
    question: "Do you provide free consultations?",
    answer: "Yes! We offer a complimentary initial consultation to discuss your project needs and vision."
  },
  {
    question: "What areas do you serve?",
    answer: "We primarily serve Mumbai, Delhi, Bangalore, and surrounding metropolitan areas. We're happy to travel for larger projects."
  },
  {
    question: "Do you handle project management?",
    answer: "Absolutely! We provide end-to-end project management including contractor coordination, timeline management, and quality control."
  }
]

// Animation styles
const sectionStyle = ref({
  opacity: 0,
  transform: 'translateY(20px)',
  transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
})

const formStyle = ref({
  opacity: 0,
  transform: 'translateX(-20px)',
  transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.2s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.2s'
})

const infoStyle = ref({
  opacity: 0,
  transform: 'translateX(20px)',
  transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.3s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.3s'
})

// Methods
const submitForm = async () => {
  isSubmitting.value = true
  
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Handle form submission here
    console.log('Form submitted:', form.value)
    
    // Reset form
    form.value = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      projectType: '',
      budget: '',
      message: ''
    }
    
    // Show success message (you can implement a toast notification)
    alert('Thank you! We\'ll get back to you within 24 hours.')
    
  } catch (error) {
    console.error('Error submitting form:', error)
    alert('Sorry, there was an error sending your message. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}

const toggleFaq = (index) => {
  openFaq.value = openFaq.value === index ? null : index
}

// Lifecycle
onMounted(() => {
  // Initial animations
  setTimeout(() => {
    sectionStyle.value = {
      opacity: 1,
      transform: 'translateY(0)',
      transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }, 200)
  
  setTimeout(() => {
    formStyle.value = {
      opacity: 1,
      transform: 'translateX(0)',
      transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }, 400)
  
  setTimeout(() => {
    infoStyle.value = {
      opacity: 1,
      transform: 'translateX(0)',
      transition: 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
    }
  }, 500)
})

// Meta tags
useHead({
  title: 'Contact Us - Shomli Interiors',
  meta: [
    {
      name: 'description',
      content: 'Get in touch with Shomli Interiors. Ready to transform your space? Contact our design experts for a free consultation.'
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