<script lang="ts">
  import { fade } from 'svelte/transition';
  import { quintOut } from 'svelte/easing';
  import Motor from '$lib/assets/backiee-318259-landscape.jpg';
  import { CalendarCog, LogIn, Search, Car, Star, Users, Snowflake, DoorOpen, Trophy, AlarmClock, MapPin, PhoneCall } from '@lucide/svelte';
  import AudiM from '$lib/assets/Audi main.png';
  import Jaguar from '$lib/assets/jaguar.png';
  import Audi from '$lib/assets/Audi.png';
  import BMW from '$lib/assets/BMW.png';
  import Lamborghini from '$lib/assets/Lambo.png';

  let isOpen = false;
  let location = '';
  let pickUpDate = '';
  let returnDate = '';

  function toggleSearch() {
    isOpen = !isOpen;
  }

  // Array of step objects
  const steps = [
    {
      icon: LogIn,
      text: "Register or Login"
    },
    {
      icon: Search,
      text: "Choose location and find your car"
    },
    {
      icon: CalendarCog,
      text: "Set pick-up date and return date"
    },
    {
      icon: Car,
      text: "Book your car and we'll deliver to you"
    }
  ];

  // Add this array for car deals
  const carDeals = [
    {
      img: Jaguar,
      alt: "Jaguar XE L P250",
      name: "Jaguar XE L P250",
      rating: 4.8,
      reviews: 2436,
      passengers: 4,
      transmission: "Auto",
      ac: true,
      doors: 4,
      price: 1800
    },
    {
      img: Audi,
      alt: "Audi R8",
      name: "Audi R8",
      rating: 4.6,
      reviews: 1936,
      passengers: 2,
      transmission: "Auto",
      ac: true,
      doors: 2,
      price: 2100
    },
    {
      img: BMW,
      alt: "BMW M3",
      name: "BMW M3",
      rating: 4.5,
      reviews: 2036,
      passengers: 4,
      transmission: "Auto",
      ac: true,
      doors: 4,
      price: 1600
    },
    {
      img: Lamborghini,
      alt: "Lamborghini Huracan",
      name: "Lamborghini Huracan",
      rating: 4.3,
      reviews: 2236,
      passengers: 2,
      transmission: "Auto",
      ac: true,
      doors: 2,
      price: 2300
    }
  ];

  // Why Choose Us features as array of objects
  const whyChooseUs = [
    {
      icon: Trophy,
      text: "Best price guaranteed 100%"
    },
    {
      icon: Car,
      text: "Experience driver, don’t worry anymore"
    },
    {
      icon: AlarmClock,
      text: "24 hour depvery and support"
    },
    {
      icon: MapPin,
      text: "Direct to your place and we'll depver it"
    },
    {
      icon: PhoneCall,
      text: "24/7 technical support"
    }
  ];
</script>

<section class="min-h-screen -mt-[5.5rem] bg-cover bg-center" style="background-image: url('{Motor}');">
 

  <div class="text-center mt-[40rem]">
    <h2 class="text-5xl font-bold text-white">Discover the Joy of Flexible and Affordable Car Rentals</h2>
    <p class="text-white mt-4 mx-auto max-w-lg">With our car rental services, you can experience the ultimate convenience and freedom of exploring your destination at your own pace.</p>
  </div>

</section>

<section class=" flex flex-col items-center justify-center bg-gray-100 p-4">
  <a href="#" class="text-blue-600 hover:underline mb-4">HOW IT WORK</a>
  <h2 class="text-2xl font-bold text-gray-800 mb-6">Rent with following 3 working steps</h2>
  <div class="flex flex-col md:flex-row justify-center space-y-6 md:space-y-0 md:space-x-6">
    {#each steps as step}
      <div class="flex-1 bg-white p-6 rounded-lg shadow-md text-center">
        <div class="bg-blue-100 w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center">
          <span class="text-blue-600 text-xl"><svelte:component this={step.icon} /></span>
        </div>
        <p class="text-gray-600">{step.text}</p>
      </div>
    {/each}
  </div>
</section>
<section class=" bg-black px-4 py-14 text-white">
  <div class="flex flex-col md:flex-row items-center justify-between">
    <div class="ml-0 w-full md:w-1/2">
      <img src={AudiM} alt="Car Image" class="w-full h-auto object-cover -ml-8" >
    </div>
    <div class="w-full md:w-1/2 p-6">
      <a href="#" class="text-yellow-600 hover:underline mb-4 inline-block">WHY CHOOSE US</a>
      <h2 class="text-2xl font-bold text-white mb-4">We offer the best experience with our rental deals</h2>
      <ul class="space-y-2">
        {#each whyChooseUs as feature}
          <li class="flex items-center">
            <span class="bg-gray-300 rounded-xl p-3 mr-3 flex items-center justify-center">
              <svelte:component this={feature.icon} class="text-black size-5" />
            </span>
            <span class="text-white">{feature.text}</span>
          </li>
        {/each}
      </ul>
    </div>
  </div>

</section>
<section class="min-h-screen flex flex-col items-center justify-center bg-white p-4">
  <a href="#" class="text-blue-500 hover:underline mb-4">POPULAR RENTAL DEALS</a>
  <h2 class="text-3xl font-bold text-gray-800 mb-8">Most popular cars rental deals</h2>
  <div class="grid grid-cols-1 md:grid-cols-4 gap-6 w-full max-w-6xl">
    {#each carDeals as car}
      <div class="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
        <img src={car.img} alt={car.alt} class="object-cover h-20 mb-2">
        <h3 class="text-lg font-semibold">{car.name}</h3>
        <div class="flex items-center mb-2">
          <span class="text-gray-400"><Star /></span>
          <span class="text-gray-600">{car.rating} ({car.reviews.toLocaleString()} reviews)</span>
        </div>
        <div class="text-gray-600 space-y-1">
          <p class="flex items-center gap-2"><span class="text-gray-400"><Users /></span> {car.passengers} Passengers</p>
          <p class="flex items-center gap-2"><span class="text-gray-400"><Car /></span> {car.transmission}</p>
          <p class="flex items-center gap-2"><span class="text-gray-400"><Snowflake /></span> Air Conditioning</p>
          <p class="flex items-center gap-2"><span class="text-gray-400"><DoorOpen /></span> {car.doors} Doors</p>
        </div>
        <p class="text-lg font-bold text-gray-800 mt-2">
          Price <span class="text-blue-600">${car.price.toLocaleString()} / day</span>
        </p>
        <button class="mt-2 w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Rent Now →</button>
      </div>
    {/each}
  </div>
  <a href="/rents" class="mt-6 text-blue-500 hover:underline flex items-center">Show all vehicles →</a>
</section>

<section class="min-h-screen flex flex-col items-center justify-center bg-purple-800 text-white p-6">
  <h2 class="text-3xl font-bold mb-6">Facts In Numbers</h2>
  <p class="text-center mb-8">Amet has no class. Facilisis ipsum at velit cursus. Ut etiam ut amet, consectetur interdum at semper.</p>
  <div class="grid grid-cols-1 md:grid-cols-4 gap-6 w-full max-w-5xl">
    <div class="bg-yellow-400 text-purple-800 p-4 rounded-lg text-center">
      <h3 class="text-2xl font-bold">540+</h3>
      <p>Cars</p>
    </div>
    <div class="bg-yellow-400 text-purple-800 p-4 rounded-lg text-center">
      <h3 class="text-2xl font-bold">20k+</h3>
      <p>Customers</p>
    </div>
    <div class="bg-yellow-400 text-purple-800 p-4 rounded-lg text-center">
      <h3 class="text-2xl font-bold">25+</h3>
      <p>Years</p>
    </div>
    <div class="bg-yellow-400 text-purple-800 p-4 rounded-lg text-center">
      <h3 class="text-2xl font-bold">20m+</h3>
      <p>Views</p>
    </div>
  </div>
</section>

<section class="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
  <h2 class="text-3xl font-bold text-gray-800 mb-6">Download mobile app</h2>
  <p class="text-center mb-8 text-gray-600">Imperdiet etiam vitae urna. Ut etiam ut amet, consectetur interdum at semper.</p>
  <div class="flex space-x-6">
    <img src="https://via.placeholder.com/100x200" alt="App Store" class="w-24 h-48 object-cover">
    <img src="https://via.placeholder.com/100x200" alt="Google Play" class="w-24 h-48 object-cover">
  </div>
</section>