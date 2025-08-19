<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Hero Section -->
    <section class="bg-gray-900 text-white py-16">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
          <p class="text-xl text-gray-300">
            Please read these terms carefully before using our services
          </p>
          <p class="text-sm text-gray-400 mt-4">
            Last updated: {{ lastUpdated }}
          </p>
        </div>
      </div>
    </section>

    <!-- Content Section -->
    <section class="py-16">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white rounded-lg shadow-sm p-8 md:p-12">
          
          <!-- Introduction -->
          <div class="mb-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-4">Agreement to Terms</h2>
            <p class="text-gray-600 leading-relaxed mb-4">
              These Terms of Service ("Terms") govern your use of the Shomli Interiors website and services provided by Shomli Interiors Pvt Ltd ("we," "our," or "us"). By accessing or using our services, you agree to be bound by these Terms.
            </p>
            <p class="text-gray-600 leading-relaxed">
              If you do not agree to these Terms, please do not use our services.
            </p>
          </div>

          <!-- Services Description -->
          <div class="mb-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Our Services</h2>
            <p class="text-gray-600 leading-relaxed mb-4">
              Shomli Interiors provides professional interior design services, including but not limited to:
            </p>
            <ul class="text-gray-600 space-y-2 ml-6">
              <li class="flex items-start">
                <Icon name="lucide:home" class="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                Residential interior design and space planning
              </li>
              <li class="flex items-start">
                <Icon name="lucide:building" class="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                Commercial and office space design
              </li>
              <li class="flex items-start">
                <Icon name="lucide:coffee" class="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                Hospitality and retail design
              </li>
              <li class="flex items-start">
                <Icon name="lucide:lightbulb" class="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                Design consultation and project management
              </li>
            </ul>
          </div>

          <!-- User Responsibilities -->
          <div class="mb-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">User Responsibilities</h2>
            <p class="text-gray-600 leading-relaxed mb-4">
              When using our services, you agree to:
            </p>
            <ul class="text-gray-600 space-y-3 ml-6">
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Provide accurate and complete information about your project requirements
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Make timely payments as agreed in your service contract
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Comply with all applicable laws and regulations
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Respect our intellectual property rights
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Maintain the confidentiality of any proprietary information shared
              </li>
            </ul>
          </div>

          <!-- Payment Terms -->
          <div class="mb-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Payment Terms</h2>
            <div class="space-y-4">
              <div>
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Payment Schedule</h3>
                <p class="text-gray-600 leading-relaxed">
                  Payment terms will be specified in your individual service agreement. Typically, projects require an initial deposit with remaining payments due at specified milestones.
                </p>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Late Payments</h3>
                <p class="text-gray-600 leading-relaxed">
                  Late payments may result in project delays or suspension of services. Interest charges may apply to overdue amounts as specified in your service agreement.
                </p>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Refunds</h3>
                <p class="text-gray-600 leading-relaxed">
                  Refund policies vary by service type and project stage. Please refer to your specific service agreement for detailed refund terms.
                </p>
              </div>
            </div>
          </div>

          <!-- Intellectual Property -->
          <div class="mb-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Intellectual Property Rights</h2>
            <div class="space-y-4">
              <div>
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Our Content</h3>
                <p class="text-gray-600 leading-relaxed">
                  All content on our website, including designs, images, text, and trademarks, is owned by Shomli Interiors and protected by intellectual property laws. You may not use our content without written permission.
                </p>
              </div>
              <div>
                <h3 class="text-lg font-semibold text-gray-800 mb-2">Design Work</h3>
                <p class="text-gray-600 leading-relaxed">
                  Original design work created specifically for your project becomes your property upon full payment. However, we retain the right to use project images for marketing purposes unless otherwise agreed.
                </p>
              </div>
            </div>
          </div>

          <!-- Project Changes -->
          <div class="mb-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Project Changes and Modifications</h2>
            <p class="text-gray-600 leading-relaxed mb-4">
              Changes to project scope, design specifications, or timeline may result in additional costs and extended completion dates. All modifications must be agreed upon in writing.
            </p>
            <div class="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
              <div class="flex items-start">
                <Icon name="lucide:info" class="w-6 h-6 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h4 class="font-semibold text-blue-800 mb-2">Important Note</h4>
                  <p class="text-blue-700 text-sm">
                    Significant changes after design approval may impact project timeline and budget. We recommend finalizing requirements early in the design process.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Limitation of Liability -->
          <div class="mb-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Limitation of Liability</h2>
            <p class="text-gray-600 leading-relaxed mb-4">
              To the maximum extent permitted by law, Shomli Interiors shall not be liable for:
            </p>
            <ul class="text-gray-600 space-y-2 ml-6">
              <li class="flex items-start">
                <span class="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Indirect, incidental, or consequential damages
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Delays caused by factors beyond our control
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Issues arising from client-supplied materials or information
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Damages exceeding the total project value
              </li>
            </ul>
          </div>

          <!-- Termination -->
          <div class="mb-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Termination</h2>
            <p class="text-gray-600 leading-relaxed mb-4">
              Either party may terminate services under the following conditions:
            </p>
            <ul class="text-gray-600 space-y-2 ml-6">
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Breach of contract terms by either party
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Written notice as specified in the service agreement
              </li>
              <li class="flex items-start">
                <span class="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Non-payment of invoices beyond agreed terms
              </li>
            </ul>
            <p class="text-gray-600 leading-relaxed mt-4">
              Upon termination, payment is due for all work completed to date.
            </p>
          </div>

          <!-- Governing Law -->
          <div class="mb-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Governing Law</h2>
            <p class="text-gray-600 leading-relaxed">
              These Terms are governed by the laws of India. Any disputes will be resolved through the courts of Mumbai, Maharashtra, India.
            </p>
          </div>

          <!-- Changes to Terms -->
          <div class="mb-12">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Changes to These Terms</h2>
            <p class="text-gray-600 leading-relaxed">
              We reserve the right to modify these Terms at any time. Changes will be posted on our website with an updated effective date. Continued use of our services after changes constitutes acceptance of the new Terms.
            </p>
          </div>

          <!-- Contact Information -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            <p class="text-gray-600 leading-relaxed mb-4">
              If you have questions about these Terms of Service, please contact us:
            </p>
            <div class="bg-gray-50 rounded-lg p-6">
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <Icon name="lucide:mail" class="w-5 h-5 text-blue-500" />
                  <a href="mailto:legal@shomli.com" class="text-blue-600 hover:text-blue-800">
                    legal@shomli.com
                  </a>
                </div>
                <div class="flex items-center gap-3">
                  <Icon name="lucide:phone" class="w-5 h-5 text-blue-500" />
                  <a href="tel:+911234567890" class="text-blue-600 hover:text-blue-800">
                    +91 123 456 7890
                  </a>
                </div>
                <div class="flex items-start gap-3">
                  <Icon name="lucide:map-pin" class="w-5 h-5 text-blue-500 mt-0.5" />
                  <span class="text-gray-600">
                    123 Design Lane<br>Mumbai, India 400001
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Acceptance -->
          <div class="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
            <div class="flex items-start">
              <Icon name="lucide:check-circle" class="w-6 h-6 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h4 class="font-semibold text-green-800 mb-2">Acceptance of Terms</h4>
                <p class="text-green-700 text-sm">
                  By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                </p>
              </div>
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
  title: 'Terms of Service - Shomli Interiors',
  meta: [
    { 
      name: 'description', 
      content: 'Terms of Service for Shomli Interiors. Read our terms and conditions for using our interior design services and website.' 
    },
    { name: 'keywords', content: 'terms of service, terms and conditions, Shomli Interiors, interior design services' }
  ]
})

// Last updated date
const lastUpdated = new Date().toLocaleDateString('en-US', { 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
})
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

section {
  animation: fadeInUp 0.6s ease-out;
}
</style>