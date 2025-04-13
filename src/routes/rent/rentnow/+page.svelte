<script lang="ts">
    import type { PageData } from './$types';
    import Car from '$lib/assets/Dc2.svg'
    import R1 from '$lib/assets/rent1.svg'
    import R2 from '$lib/assets/rent2.svg'
    import R3 from '$lib/assets/rent3.svg'



     // Car data
     const car = {
      name: "Nissan GT - R",
      rating: 4.8,
      reviews: 482,
      description: "NISMO has become the embodiment of Nissan's outstanding performance, inspired by the most unforgiving proving ground, the \"race track\".",
      type: "Sport",
      steering: "Manual",
      capacity: "2 Person",
      gasoline: "70L",
      price: "$80.00",
      period: "/ day",
      images: {
        main: Car,
        thumbnails: [
          R1,
          R2,
          R3
        ]
      },
      userReviews: [
        {
          name: "Alex Stanton",
          username: "@alex_stanton",
          date: "21 July 2022",
          rating: 4.5,
          comment: "We rented this car for a week and it was amazing! From the BMW M4 I had, I moved to the technical ability of this car. Good engine for a sport design car with a decent price."
        },
        {
          name: "Skylar Dias",
          username: "@dias_s",
          date: "20 July 2022",
          rating: 4.5,
          comment: "We are greatly helped by the existence of the FDB672 Application. I have tried several apps and only this app actually works! The process is also easy, it's more economical and practical than others."
        }
      ]
    };
  
    // Star rating component
    const StarRating = (rating: number) => {
      const fullStars = Math.floor(rating);
      const halfStar = rating % 1 >= 0.5;
      const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
      
      return {
        full: Array(fullStars).fill('★'),
        half: halfStar ? ['★'] : [],
        empty: Array(emptyStars).fill('☆')
      };
    };

    let { data }: { data: PageData } = $props();
</script>

<main class="bg-gray-50 py-8">
    <!-- Add a container div with centering classes -->
    <div class="bg-white p-4 md:p-6 rounded-lg shadow-sm w-full max-w-5xl mx-auto">
        <div class="flex flex-col md:flex-row gap-6">
          <!-- Left section: Car images and info -->
          <div class="w-full md:w-1/2">
            <div class="bg-blue-600 rounded-lg p-4 mb-4">
              <h2 class="text-lg md:text-xl font-bold text-white">Sports car with the best design and acceleration</h2>
              <p class="text-sm text-white mt-2">Safety and comfort while driving a beautiful and elegant car</p>
            </div>
            
            <!-- Main image -->
            <div class="relative mb-4">
              <img src={car.images.main} alt={car.name} class=" h-48 md:h-64 object-contain rounded-lg" />
            </div>
            
            <!-- Thumbnail images -->
            <div class="grid grid-cols-3 gap-2">
              {#each car.images.thumbnails as thumbnail, i}
                <div class="rounded-lg overflow-hidden">
                  <img src={thumbnail} alt={`${car.name} view ${i+1}`} class="w-full h-16 md:h-20 object-cover" />
                </div>
              {/each}
            </div>
            
            <!-- Reviews section -->
            <div class="mt-6">
              <div class="flex items-center justify-between">
                <h3 class="font-bold">Reviews</h3>
                <span class="text-sm bg-blue-100 px-2 py-1 rounded-lg">{car.userReviews.length}</span>
              </div>
              
              <!-- User reviews -->
              <div class="mt-4 space-y-4">
                {#each car.userReviews as review}
                  <div class="border-b pb-4">
                    <div class="flex justify-between items-start">
                      <div class="flex items-center">
                        <div class="w-8 h-8 bg-gray-200 rounded-full mr-2"></div>
                        <div>
                          <p class="font-medium">{review.name}</p>
                          <p class="text-xs text-gray-500">{review.username}</p>
                        </div>
                      </div>
                      <div class="text-xs text-gray-500">{review.date}</div>
                    </div>
                    
                    <!-- Review stars -->
                    <div class="flex text-yellow-400 mt-2">
                      {#each StarRating(review.rating).full as _}
                        <span>★</span>
                      {/each}
                      {#each StarRating(review.rating).half as _}
                        <span>★</span>
                      {/each}
                      {#each StarRating(review.rating).empty as _}
                        <span class="text-gray-300">☆</span>
                      {/each}
                    </div>
                    
                    <p class="text-sm mt-2">{review.comment}</p>
                  </div>
                {/each}
              </div>
              
              <button class="w-full mt-4 text-center text-sm text-blue-500">Show All</button>
            </div>
          </div>
          
          <!-- Right section: Car details -->
          <div class="w-full md:w-1/2">
            <!-- Car title and rating -->
            <div class="mb-4">
              <h1 class="text-xl md:text-2xl font-bold">{car.name}</h1>
              <div class="flex items-center mt-1">
                <div class="flex text-yellow-400">
                  {#each StarRating(car.rating).full as _}
                    <span>★</span>
                  {/each}
                  {#each StarRating(car.rating).half as _}
                    <span>★</span>
                  {/each}
                  {#each StarRating(car.rating).empty as _}
                    <span class="text-gray-300">☆</span>
                  {/each}
                </div>
                <span class="text-sm text-gray-500 ml-2">{car.reviews} reviews</span>
              </div>
            </div>
            
            <!-- Car description -->
            <p class="text-sm text-gray-600 mb-6">{car.description}</p>
            
            <!-- Car specs -->
            <div class="grid grid-cols-2 gap-4 mb-6">
              <div class="flex flex-col">
                <span class="text-sm text-gray-500">Type Car</span>
                <span class="font-medium">{car.type}</span>
              </div>
              <div class="flex flex-col">
                <span class="text-sm text-gray-500">Steering</span>
                <span class="font-medium">{car.steering}</span>
              </div>
              <div class="flex flex-col">
                <span class="text-sm text-gray-500">Capacity</span>
                <span class="font-medium">{car.capacity}</span>
              </div>
              <div class="flex flex-col">
                <span class="text-sm text-gray-500">Gasoline</span>
                <span class="font-medium">{car.gasoline}</span>
              </div>
            </div>
            
            <!-- Price and CTA -->
            <div class="mt-auto">
              <div class="flex items-end justify-between">
                <div>
                  <span class="text-xl md:text-2xl font-bold">{car.price}</span>
                  <span class="text-gray-500">{car.period}</span>
                </div>
                <button class="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-lg">
                  Rent Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
  </main>  


  