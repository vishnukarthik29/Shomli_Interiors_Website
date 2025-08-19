<template>
  <section class="py-24">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-6xl  tracking-tight text-white font-playfair">Let's Create Together</h2>
        <p class="mt-4 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto font-nunito italic">
          Have a project in mind? Fill out the form below and one of our design experts will get back to you shortly.
        </p>
      </div>
      
      <div class="max-w-3xl mx-auto font-nunito italic">
        <form @submit.prevent="submitForm" class="space-y-6 bg-white  p-8 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label for="name" class="block text-sm font-medium text-black mb-2">
                Full Name *
              </label>
              <input
                id="name"
                v-model="contactForm.name"
                type="text"
                required
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#4ad1a4] focus:border-[#4ad1a4] transition-colors"
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label for="email" class="block text-sm font-medium text-black mb-2">
                Email Address *
              </label>
              <input
                id="email"
                v-model="contactForm.email"
                type="email"
                required
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#4ad1a4]  focus:border-[#4ad1a4]   transition-colors"
                placeholder="Enter your email address"
              />
            </div>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label for="phone" class="block text-sm font-medium text-black mb-2">
                Phone Number
              </label>
              <input
                id="phone"
                v-model="contactForm.phone"
                type="tel"
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#4ad1a4]  focus:border-[#4ad1a4]   transition-colors"
                placeholder="Enter your phone number"
              />
            </div>
            <div>
              <label for="projectType" class="block text-sm font-medium text-black mb-2">
                Project Type *
              </label>
              <select
                id="projectType"
                v-model="contactForm.projectType"
                required
                class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#4ad1a4]  focus:border-[#4ad1a4]   transition-colors"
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
            <label for="budget" class="block text-sm font-medium text-black mb-2">
              Budget Range
            </label>
            <select
              id="budget"
              v-model="contactForm.budget"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#4ad1a4]  focus:border-[#4ad1a4]   transition-colors"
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
            <label for="message" class="block text-sm font-medium text-black mb-2">
              Project Details *
            </label>
            <textarea
              id="message"
              v-model="contactForm.message"
              required
              rows="5"
              class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[#4ad1a4] focus:border-blue-500   transition-colors resize-vertical"
              placeholder="Tell us about your project, timeline, specific requirements, and any other details that would help us understand your vision..."
            ></textarea>
          </div>

          <div class="flex items-center">
            <input
              id="newsletter"
              v-model="contactForm.newsletter"
              type="checkbox"
              class="h-4 w-4 text-[#4ad1a4] focus:ring-[#4ad1a4] border-gray-300 dark:border-gray-600 rounded"
            />
            <label for="newsletter" class="ml-2 text-sm text-black ">
              Subscribe to our newsletter for design tips and project updates
            </label>
          </div>

          <button
            type="submit"
            :disabled="isSubmitting"
            class="w-full bg-[#4ad1a4] text-white font-medium py-4 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 hover:shadow-lg disabled:transform-none disabled:hover:shadow-none flex items-center justify-center gap-2"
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
</template>

<script setup>
import { ref } from 'vue'

// Emits for parent component communication
const emit = defineEmits(['form-submitted'])

// Contact form data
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
    // Emit form data to parent component
    emit('form-submitted', { ...contactForm.value })
    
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
</script>