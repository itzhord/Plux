<script lang="ts">

import { onMount } from 'svelte';

let mounted = $state(false);
let activeAccordion = $state(null);

onMount(() => {
  mounted = true;
});

function toggleAccordion(index :any ) {
  activeAccordion = activeAccordion === index ? null : index;
}

const stats = [
  { number: '20k+', label: 'Happy Customers' },
  { number: '540+', label: 'Count of cars' },
  { number: '25+', label: 'Years of experience' }
];

const features = [
  {
    title: 'Variety Brands',
    description: 'Many car brands have been integrated well into our car rental application'
  },
  {
    title: 'Awesome Support',
    description: 'Best automotive support and supportive service for all our customers'
  },
  {
    title: 'Maximum Freedom',
    description: 'Many open spaces without traffic jam and crowded people. Full various amazing with fabulous nature'
  },
  {
    title: 'Flexibility On The Go',
    description: 'Very efficient check and speed as rail efficient. We have 2 branch offices have various car'
  }
];

const roadFeatures = [
  'Many different amazing cars',
  'Flexible rent duration (daily, weekly, monthly)',
  'Car maintenance and support 24/7',
  'Comprehensive Insurance'
];

const reviews = [
  {
    name: 'Emanuel Braja',
    review: 'In congue neque sit magna habitasse ut sapien tristis. Sed scelerisque. Ante velt tristique facilisis duis nunc magna. In sapien massa...',
    rating: 5
  },
  {
    name: 'Ryan Graves',
    review: 'Purus mauris consequent molest. Nisl condimentum rhoncus tortor lorem elit, Finibus vel quis magna adipiscing felis.',
    rating: 5
  },
  {
    name: 'Peter Watson',
    review: 'In congue vitae dolor tempus tristique, et mollit pellentesque sociis. Sed semper nunc sodales magna. Nisl nunc quis sit pellentesque nisi.',
    rating: 5
  }
];

const faq = [
  {
    question: 'How does it works?',
    answer: 'Browse to find your perfect vehicle, enjoy full insurance coverage, fuel efficient cars, contactless pick up at all of our locations around the world. Local representatives in over than 200 locations, each eager to help you.'
  },
  {
    question: 'Can I rent a car without a credit card?',
    answer: 'We require a valid credit card for security purposes. However, we accept debit cards in some locations with additional verification.'
  },
  {
    question: 'What are the requirements for renting a car?',
    answer: 'You need a valid driver\'s license, be at least 21 years old, and have a credit card in your name for the security deposit.'
  },
  {
    question: 'Does Car Rental allow me to tow with or attach a hitch to the rental vehicle?',
    answer: 'Towing is not permitted with our rental vehicles for insurance and safety reasons.'
  },
  {
    question: 'Does Car Rental offer coverage protections for purchase with my rental?',
    answer: 'Yes, we offer various insurance options including collision damage waiver, theft protection, and liability coverage.'
  }
];

</script>

<div class="">


  <!-- Hero Section -->
  <section class="relative bg-gradient-to-br  py-20">
    <div class="container mx-auto px-6">
      <div class="text-center mb-16">
        <h1 class="text-4xl md:text-6xl font-bold text-gray-900 mb-4">About Us</h1>
        <nav class="text-sm text-gray-600">
          <span>Home</span> / <span class="text-purple-600">About Us</span>
        </nav>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div class={`space-y-8 ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div>
            <h2 class="text-4xl font-bold text-gray-900 mb-4">
              Where every drive feels extraordinary
            </h2>
          </div>
          
          <div class="space-y-6">
            {#each features as feature, i}
              <div class={`${mounted ? 'animate-fade-in-up' : 'opacity-0'}`} style="animation-delay: {i * 100}ms">
                <h3 class="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p class="text-gray-600">{feature.description}</p>
              </div>
            {/each}
          </div>
        </div>

        <div class={`relative ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`} style="animation-delay: 300ms">
          <div class="relative h-96 bg-gradient-to-br from-purple-400 via-pink-300 to-blue-400 rounded-2xl overflow-hidden">
            <div class="absolute inset-0 bg-black/20"></div>
            <div class="absolute inset-0 flex items-center justify-center">
              <button class="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <div class="w-0 h-0 border-l-[12px] border-l-purple-600 border-y-[8px] border-y-transparent ml-1"></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {#each stats as stat, i}
          <div class={`${mounted ? 'animate-fade-in-up' : 'opacity-0'}`} style="animation-delay: {i * 150}ms">
            <div class="text-4xl font-bold text-purple-600 mb-2">{stat.number}</div>
            <div class="text-gray-600">{stat.label}</div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Memories Section -->
  <section class="py-20 bg-white">
    <div class="container mx-auto px-6">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class={`space-y-6 ${mounted ? 'animate-fade-in-left' : 'opacity-0'}`}>
          <h2 class="text-3xl font-bold text-gray-900">
            Unlock unforgettable memories on the road
          </h2>
          <p class="text-gray-600">
            A simple and easy way and manage. Discover how to get awesome perfection heritage of
            each province or every single places in Indonesia.
          </p>
          
          <div class="space-y-4">
            {#each roadFeatures as feature, i}
              <div class="flex items-center space-x-3">
                <div class="w-2 h-2 bg-purple-600 rounded-full"></div>
                <span class="text-gray-700">{feature}</span>
              </div>
            {/each}
          </div>
        </div>

        <div class={`relative ${mounted ? 'animate-fade-in-right' : 'opacity-0'}`}>
          <div class="h-80 bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl"></div>
        </div>
      </div>
    </div>
  </section>

  <!-- App Download Section -->
  <section class="py-20 bg-gradient-to-r from-purple-600 to-blue-600">
    <div class="container mx-auto px-6">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class={`relative ${mounted ? 'animate-fade-in-left' : 'opacity-0'}`}>
          <div class="w-64 h-96 mx-auto">
            <div class="w-full h-full bg-white rounded-3xl shadow-2xl flex items-center justify-center">
              <div class="w-56 h-80 bg-gray-100 rounded-2xl"></div>
            </div>
          </div>
        </div>

        <div class={`text-white space-y-6 ${mounted ? 'animate-fade-in-right' : 'opacity-0'}`}>
          <div class="text-sm opacity-90">Download our app</div>
          <h2 class="text-3xl font-bold">Download our app</h2>
          <p class="text-white/90">
            Use the car booking app to easily find a vehicle for rental that is close in your location. App lets you book vehicle without any delay.
          </p>
          
          <div class="flex space-x-4">
            <div class="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2">
              <span class="text-xl">🍎</span>
              <div>
                <div class="text-xs">Download on the</div>
                <div class="font-semibold">App Store</div>
              </div>
            </div>
            
            <div class="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2">
              <span class="text-xl">📱</span>
              <div>
                <div class="text-xs">Get it on</div>
                <div class="font-semibold">Google Play</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Reviews Section -->
  <section class="py-20 bg-gray-50">
    <div class="container mx-auto px-6">
      <h2 class="text-3xl font-bold text-center text-gray-900 mb-12">
        Reviews from our customers
      </h2>
      
      <div class="grid md:grid-cols-3 gap-8">
        {#each reviews as review, i}
          <div class={`bg-white p-6 rounded-2xl shadow-sm ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`} style="animation-delay: {i * 200}ms">
            <div class="text-4xl text-purple-200 mb-4">"</div>
            <p class="text-gray-600 mb-6">{review.review}</p>
            
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full"></div>
              <div>
                <div class="font-semibold text-gray-900">{review.name}</div>
                <div class="flex text-yellow-400">
                  {'★'.repeat(review.rating)}
                </div>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- FAQ Section -->
  <section class="py-20 bg-white">
    <div class="container mx-auto px-6">
      <h2 class="text-3xl font-bold text-center text-gray-900 mb-12">
        Top Car Rental Questions
      </h2>
      
      <div class="max-w-3xl mx-auto space-y-4">
        {#each faq as item, i}
          <div class={`border border-gray-200 rounded-lg ${mounted ? 'animate-fade-in-up' : 'opacity-0'}`} style="animation-delay: {i * 100}ms">
            <button 
              class="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              onclick={() => toggleAccordion(i)}
            >
              <span class="font-medium text-gray-900">{item.question}</span>
              <span class="text-gray-400 transform transition-transform {activeAccordion === i ? 'rotate-180' : ''}">
                ▼
              </span>
            </button>
            
            {#if activeAccordion === i}
              <div class="px-6 pb-4 text-gray-600 animate-fade-in">
                {item.answer}
              </div>
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="py-20 bg-gradient-to-r from-purple-600 to-blue-600">
    <div class="container mx-auto px-6 text-center text-white">
      <h2 class="text-3xl font-bold mb-4">Looking for a car?</h2>
      <p class="text-xl mb-2">+537 547-6401</p>
      <p class="text-white/90 mb-8">
        Get the right car right now on our car rental platform
      </p>
      
      <button class="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
        Request now
      </button>
    </div>
  </section>

 
</div>
