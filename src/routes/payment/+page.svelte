<script lang="ts">
  import { onMount } from 'svelte';

  let { data }: { data: any } = $props();
  
  let windowWidth = 0;
  let isMobile = false;
  
  const carModel = $derived(data.car.name);
  const subtotal = $derived(data.pricing.baseTotal);
  const tax = $derived(data.pricing.serviceFee);
  const totalPrice = $derived(data.pricing.total);
  const reviewCount = $derived(`${data.car.reviews ?? 0}+`);
  const rating = $derived(data.car.rating);
  
  // Form data
  let billingInfo = {
    name: "",
    phone: "",
    address: "",
    city: ""
  };
  
  let rentalInfo = {
    pickupLocation: data.booking.pickupLocation,
    pickupDate: data.booking.pickupDate,
    pickupTime: data.booking.pickupTime,
    dropoffLocation: data.booking.dropoffLocation,
    dropoffDate: data.booking.dropoffDate,
    dropoffTime: data.booking.dropoffTime
  };
  
  let paymentMethod = $state("creditCard");
  let cardInfo = {
    cardNumber: "",
    cardHolder: "",
    expirationDate: "",
    cvc: ""
  };
  
  let marketingConsent = $state(false);
  let termsConsent = $state(false);
  
  // Handle responsive layout
  onMount(() => {
    const handleResize = () => {
      windowWidth = window.innerWidth;
      isMobile = windowWidth < 768;
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  });
  
  // Handle form submission
  function handleSubmit() {
    if (!termsConsent) {
      alert("Please agree to our terms and conditions to continue.");
      return;
    }
    // Process rental booking
    console.log("Booking submitted:", { billingInfo, rentalInfo, paymentMethod, cardInfo });
    alert("Your rental has been booked!");
  }

  let confirmed = $state(false);
  let bookingReference = $state('');
  let payerName = $state('');
  let payerEmail = $state('');
  let payerPhone = $state('');
  let cardNumber = $state('');
  let cardExpiry = $state('');
  let cardCvc = $state('');
  let acceptedTerms = $state(false);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

  const confirmationCode = () =>
    `PLX-${data.car.id}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
</script>

<svelte:head>
  <title>Payment · {carModel}</title>
  <meta
    name="description"
    content={`Review the payment details for ${carModel}, confirm the total, and finish your booking.`}
  />
</svelte:head>

<!-- Correcttion was made -->
<div class="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
  <div class="max-w-7xl mx-auto">
    <div class="flex flex-col md:flex-row gap-6">
      <!-- Main Form Section -->
      <div class="md:w-2/3 space-y-6">
        <!-- Billing Info -->
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex justify-between items-center mb-4">
            <div>
              <h2 class="text-lg font-medium text-gray-900">Billing Info</h2>
              <p class="text-sm text-blue-500">Please enter your billing info</p>
            </div>
            <span class="text-sm text-gray-500">Step 1 of 4</span>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input 
                type="text" 
                id="name" 
                placeholder="Your name" 
                bind:value={billingInfo.name}
                class="w-full px-3 py-2 bg-gray-100 rounded-md placeholder-gray-400"
              />
            </div>
            
            <div>
              <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input 
                type="tel" 
                id="phone" 
                placeholder="Phone number" 
                bind:value={billingInfo.phone}
                class="w-full px-3 py-2 bg-gray-100 rounded-md placeholder-gray-400"
              />
            </div>
            
            <div>
              <label for="address" class="block text-sm font-medium text-gray-700 mb-1">Address</label>
              <input 
                type="text" 
                id="address" 
                placeholder="Address" 
                bind:value={billingInfo.address}
                class="w-full px-3 py-2 bg-gray-100 rounded-md placeholder-gray-400"
              />
            </div>
            
            <div>
              <label for="city" class="block text-sm font-medium text-gray-700 mb-1">Town / City</label>
              <input 
                type="text" 
                id="city" 
                placeholder="Town or city" 
                bind:value={billingInfo.city}
                class="w-full px-3 py-2 bg-gray-100 rounded-md placeholder-gray-400"
              />
            </div>
          </div>
        </div>
        
        <!-- Rental Info -->
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex justify-between items-center mb-4">
            <div>
              <h2 class="text-lg font-medium text-gray-900">Rental Info</h2>
              <p class="text-sm text-blue-500">Please select your rental date</p>
            </div>
            <span class="text-sm text-gray-500">Step 2 of 4</span>
          </div>
          
          <!-- Pick-Up -->
          <div class="mb-6">
            <div class="flex items-center mb-2">
              <input 
                type="radio" 
                id="pickup" 
                name="rentalType" 
                checked 
                class="h-4 w-4 text-blue-600 focus:ring-blue-500"
              />
              <label for="pickup" class="ml-2 text-sm font-medium text-gray-700">Pick - Up</label>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div>
                <label for="pickupLocation" class="block text-sm font-medium text-gray-700 mb-1">Locations</label>
                <div class="relative">
                  <select 
                    id="pickupLocation" 
                    bind:value={rentalInfo.pickupLocation}
                    class="w-full px-3 py-2 bg-gray-100 rounded-md pr-8 appearance-none"
                  >
                    <option value="" disabled selected>Select your city</option>
                    <option value="new-york">New York</option>
                    <option value="los-angeles">Los Angeles</option>
                    <option value="chicago">Chicago</option>
                  </select>
                  <div class="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div>
                <label for="pickupDate" class="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <div class="relative">
                  <select 
                    id="pickupDate" 
                    bind:value={rentalInfo.pickupDate}
                    class="w-full px-3 py-2 bg-gray-100 rounded-md pr-8 appearance-none"
                  >
                    <option value="" disabled selected>Select your date</option>
                    <option value="2025-04-14">April 14, 2025</option>
                    <option value="2025-04-15">April 15, 2025</option>
                    <option value="2025-04-16">April 16, 2025</option>
                  </select>
                  <div class="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div>
                <label for="pickupTime" class="block text-sm font-medium text-gray-700 mb-1">Time</label>
                <div class="relative">
                  <select 
                    id="pickupTime" 
                    bind:value={rentalInfo.pickupTime}
                    class="w-full px-3 py-2 bg-gray-100 rounded-md pr-8 appearance-none"
                  >
                    <option value="" disabled selected>Select your time</option>
                    <option value="09:00">9:00 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                  </select>
                  <div class="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Drop-Off -->
          <div>
            <div class="flex items-center mb-2">
              <input 
                type="radio" 
                id="dropoff" 
                name="rentalType" 
                class="h-4 w-4 text-blue-600 focus:ring-blue-500"
              />
              <label for="dropoff" class="ml-2 text-sm font-medium text-gray-700">Drop - Off</label>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div>
                <label for="dropoffLocation" class="block text-sm font-medium text-gray-700 mb-1">Locations</label>
                <div class="relative">
                  <select 
                    id="dropoffLocation" 
                    bind:value={rentalInfo.dropoffLocation}
                    class="w-full px-3 py-2 bg-gray-100 rounded-md pr-8 appearance-none"
                  >
                    <option value="" disabled selected>Select your city</option>
                    <option value="new-york">New York</option>
                    <option value="los-angeles">Los Angeles</option>
                    <option value="chicago">Chicago</option>
                  </select>
                  <div class="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div>
                <label for="dropoffDate" class="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <div class="relative">
                  <select 
                    id="dropoffDate" 
                    bind:value={rentalInfo.dropoffDate}
                    class="w-full px-3 py-2 bg-gray-100 rounded-md pr-8 appearance-none"
                  >
                    <option value="" disabled selected>Select your date</option>
                    <option value="2025-04-15">April 15, 2025</option>
                    <option value="2025-04-16">April 16, 2025</option>
                    <option value="2025-04-17">April 17, 2025</option>
                  </select>
                  <div class="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div>
                <label for="dropoffTime" class="block text-sm font-medium text-gray-700 mb-1">Time</label>
                <div class="relative">
                  <select 
                    id="dropoffTime" 
                    bind:value={rentalInfo.dropoffTime}
                    class="w-full px-3 py-2 bg-gray-100 rounded-md pr-8 appearance-none"
                  >
                    <option value="" disabled selected>Select your time</option>
                    <option value="09:00">9:00 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="15:00">3:00 PM</option>
                  </select>
                  <div class="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg class="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Payment Method -->
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex justify-between items-center mb-4">
            <div>
              <h2 class="text-lg font-medium text-gray-900">Payment Method</h2>
              <p class="text-sm text-blue-500">Please enter your payment method</p>
            </div>
            <span class="text-sm text-gray-500">Step 3 of 4</span>
          </div>
          
          <!-- Credit Card -->
          <div class="border rounded-md p-4 mb-4">
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center">
                <input 
                  type="radio" 
                  id="creditCard" 
                  name="paymentMethod" 
                  value="creditCard"
                  bind:group={paymentMethod}
                  checked 
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <label for="creditCard" class="ml-2 text-sm font-medium text-gray-700">Credit Card</label>
              </div>
              <div class="flex space-x-2">
                <img src="/visa-icon.svg" alt="Visa" class="h-6" />
                <img src="/mastercard-icon.svg" alt="Mastercard" class="h-6" />
              </div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label for="cardNumber" class="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                <input 
                  type="text" 
                  id="cardNumber" 
                  placeholder="Card number" 
                  bind:value={cardInfo.cardNumber}
                  class="w-full px-3 py-2 bg-gray-100 rounded-md placeholder-gray-400"
                />
              </div>
              
              <div>
                <label for="expirationDate" class="block text-sm font-medium text-gray-700 mb-1">Expiration Date</label>
                <input 
                  type="text" 
                  id="expirationDate" 
                  placeholder="DD / MM / YY" 
                  bind:value={cardInfo.expirationDate}
                  class="w-full px-3 py-2 bg-gray-100 rounded-md placeholder-gray-400"
                />
              </div>
              
              <div>
                <label for="cardHolder" class="block text-sm font-medium text-gray-700 mb-1">Card Holder</label>
                <input 
                  type="text" 
                  id="cardHolder" 
                  placeholder="Card holder" 
                  bind:value={cardInfo.cardHolder}
                  class="w-full px-3 py-2 bg-gray-100 rounded-md placeholder-gray-400"
                />
              </div>
              
              <div>
                <label for="cvc" class="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                <input 
                  type="text" 
                  id="cvc" 
                  placeholder="CVC" 
                  bind:value={cardInfo.cvc}
                  class="w-full px-3 py-2 bg-gray-100 rounded-md placeholder-gray-400"
                />
              </div>
            </div>
          </div>
          
          <!-- PayPal -->
          <div class="border rounded-md p-4 mb-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <input 
                  type="radio" 
                  id="paypal" 
                  name="paymentMethod" 
                  value="paypal"
                  bind:group={paymentMethod}
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <label for="paypal" class="ml-2 text-sm font-medium text-gray-700">PayPal</label>
              </div>
              <img src="/paypal-icon.svg" alt="PayPal" class="h-6" />
            </div>
          </div>
          
          <!-- Bitcoin -->
          <div class="border rounded-md p-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <input 
                  type="radio" 
                  id="bitcoin" 
                  name="paymentMethod" 
                  value="bitcoin"
                  bind:group={paymentMethod}
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <label for="bitcoin" class="ml-2 text-sm font-medium text-gray-700">Bitcoin</label>
              </div>
              <img src="/bitcoin-icon.svg" alt="Bitcoin" class="h-6" />
            </div>
          </div>
        </div>
        
        <!-- Confirmation -->
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex justify-between items-center mb-4">
            <div>
              <h2 class="text-lg font-medium text-gray-900">Confirmation</h2>
              <p class="text-sm text-gray-500">We are getting to the end, just few clicks and your rental is ready!</p>
            </div>
            <span class="text-sm text-gray-500">Step 4 of 4</span>
          </div>
          
          <div class="space-y-4">
            <div class="flex items-start">
              <div class="flex items-center h-5">
                <input 
                  id="marketing" 
                  type="checkbox" 
                  bind:checked={marketingConsent}
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </div>
              <div class="ml-3 text-sm">
                <label for="marketing" class="font-medium text-gray-700">
                  I agree with sending an Marketing and newsletter emails. No spam, promised!
                </label>
              </div>
            </div>
            
            <div class="flex items-start">
              <div class="flex items-center h-5">
                <input 
                  id="terms" 
                  type="checkbox" 
                  bind:checked={termsConsent}
                  class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </div>
              <div class="ml-3 text-sm">
                <label for="terms" class="font-medium text-gray-700">
                  I agree with our terms and conditions and privacy policy.
                </label>
              </div>
            </div>
          </div>
          
          <div class="mt-6">
            <button 
              onclick={handleSubmit}
              class="w-auto px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Rent Now
            </button>
          </div>
          
          <div class="mt-6 flex items-center">
            <div class="rounded-full bg-gray-100 p-2 flex items-center justify-center">
              <svg class="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium text-gray-900">All your data are safe</p>
              <p class="text-xs text-gray-500">We are using the most advanced security to provide you the best experience ever.</p>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Rental Summary Sidebar -->
      <div class="md:w-1/3">
        <div class="bg-white rounded-lg shadow p-6  top-6">
          <h2 class="text-lg font-medium text-gray-900 mb-1">Rental Summary</h2>
          <p class="text-sm text-gray-500 mb-4">Prices may change depending on the length of the rental and the price of your rental car.</p>
          
          <div class="flex items-center mb-4">
            <div class="bg-blue-100 rounded-lg p-2 w-20 h-16 flex items-center justify-center">
              <img src="/car-image.svg" alt="Car" class="h-10 max-w-full" />
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900">{carModel}</h3>
              <div class="flex items-center">
                {#each Array(5) as _, i}
                  <svg class="h-4 w-4 {i < rating ? 'text-yellow-400' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                {/each}
                <span class="text-sm text-gray-500 ml-1">{reviewCount} Reviewer</span>
              </div>
            </div>
          </div>
          
          <div class="border-t border-gray-200 pt-4">
            <div class="flex justify-between py-2">
              <span class="text-gray-500">Subtotal</span>
              <span class="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            
            <div class="flex justify-between py-2">
              <span class="text-gray-500">Tax</span>
              <span class="font-medium">${tax.toFixed(2)}</span>
            </div>
            
            <div class="flex justify-between py-2 items-center">
              <span class="text-gray-500">Apply promo code</span>
              <button class="text-blue-600 text-sm font-medium">Apply now</button>
            </div>
          </div>
          
          <div class="border-t border-gray-200 pt-4 mt-2">
            <div class="flex flex-col">
              <div class="flex justify-between">
                <span class="text-lg font-medium">Total Rental Price</span>
                <span class="text-2xl font-bold">${totalPrice.toFixed(2)}</span>
              </div>
              <span class="text-sm text-gray-500">Overall price and includes rental discount</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

