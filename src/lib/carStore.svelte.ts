// Import car images
import PC1 from '$lib/assets/pc1.svg';
import PC2 from '$lib/assets/pc2.svg';
import PC3 from '$lib/assets/pc3.svg';
import PC4 from '$lib/assets/pc4.svg';
import RC1 from '$lib/assets/rc1.svg';
import RC2 from '$lib/assets/rc2.svg';
import RC3 from '$lib/assets/rc3.svg';
import RC4 from '$lib/assets/rc4.svg';
import RC5 from '$lib/assets/rc5.svg';
import RC6 from '$lib/assets/rc6.svg';
import RC7 from '$lib/assets/rc7.svg';
import RC8 from '$lib/assets/rc8.svg';
import DC1 from '$lib/assets/Dc1.svg';
import DC2 from '$lib/assets/Dc2.svg';
import DC3 from '$lib/assets/Dc3.svg';
import DC4 from '$lib/assets/Dc4.svg';
import DC5 from '$lib/assets/Dc5.svg';
import DC6 from '$lib/assets/Dc6.svg';
import DC7 from '$lib/assets/Dc7.svg';
import DC8 from '$lib/assets/Dc8.svg';
import DC9 from '$lib/assets/Dc9.svg';

import R1 from '$lib/assets/rent1.svg';
import R2 from '$lib/assets/rent2.svg';
import R3 from '$lib/assets/rent3.svg';

import Avatar1 from '$lib/assets/profile1.svg';
import Avatar2 from '$lib/assets/profile2.svg';

// Define car interface with reviews
export interface Car {
  id: number;
  name: string;
  type: string;
  price: number;
  rating: number;
  description: string;
  originalPrice: number;
  favorited: boolean;
  fuelCapacity?: string;
  transmission?: string;
  capacity?: string;
  reviews?: number;
  period: string;
  images: {
    main: string;
    thumbnails: string[];
  };
  userReviews: {
    name: string;
    image: string;
    username: string;
    date: string;
    rating: number;
    comment: string;
  }[];
}

// Initial car data - Combined and updated with reviews
export const initialPopularCars: Car[] = [
  {
    id: 1,
    name: "Koenigsegg",
    type: "SPORT",
    rating: 4.8,
    price: 99,
    description: "NISMO has become the embodiment of Nissan's outstanding performance, inspired by the most unforgiving proving ground, the 'race track'.",
    originalPrice: 109,
    favorited: true,
    fuelCapacity: "40L",
    transmission: "Manual",
    capacity: "2 People",
    reviews: 482,
    period: "/ day",
    images: {
        main: PC1,
        thumbnails: [R1, R2, R3]
      },
    userReviews: [
        {
          name: "Alex Stanton",
          image: Avatar1,
          username: "@alex_stanton",
          date: "21 July 2022",
          rating: 4.5,
          comment: "We rented this car for a week and it was amazing! From the BMW M4 I had, I moved to the technical ability of this car. Good engine for a sport design car with a decent price."
        },
        {
          name: "Skylar Dias",
          image: Avatar2,
          username: "@dias_s",
          date: "20 July 2022",
          rating: 4.5,
          comment: "We are greatly helped by the existence of the FDB672 Application. I have tried several apps and only this app actually works! The process is also easy, it's more economical and practical than others."
        }
      ]
  },
  {
    id: 2,
    name: "Nissan GT-R",
    type: "SPORT",
    rating: 4.9,
    price: 80,
    description: "A hypercar with unmatched speed and engineering precision.",
    originalPrice: 100,
    favorited: false,
    fuelCapacity: "40L",
    transmission: "Manual",
    capacity: "2 People",
    period: "/ day",
    reviews: 320,
    images: {
        main: PC2,
        thumbnails: [R1, R2, R3] // Using same thumbnails for simplicity
      },
    userReviews: [
        {
          name: "John Doe",
          image: Avatar1,
          username: "@john_doe",
          date: "15 August 2022",
          rating: 4.8,
          comment: "Incredible performance, worth every penny!"
        },
        {
          name: "Jane Smith",
          image: Avatar2,
          username: "@jane_smith",
          date: "14 August 2022",
          rating: 4.7,
          comment: "A dream car to drive, super fast and stylish."
        }
      ]
  },
  {
    id: 3,
    name: "Rolls-Royce",
    type: "SEDAN",
    reviews: 250,
    description: "A classic sports car with modern technology and comfort.",
    price: 96,
    rating: 4.7,
    originalPrice: 115,
    favorited: true,
    fuelCapacity: "40L",
    transmission: "Manual",
    capacity: "2 People",
    period: "/ day",
    images: {
        main: PC3,
        thumbnails: [R1, R2, R3] // Using same thumbnails for simplicity
      },
    userReviews: [
        {
          name: "Mike Johnson",
          image: Avatar1,
          username: "@mike_j",
          date: "10 September 2022",
          rating: 4.6,
          comment: "Great handling and a fun drive!"
        },
        {
          name: "Emma Brown",
          image: Avatar2,
          username: "@emma_b",
          date: "9 September 2022",
          rating: 4.5,
          comment: "Loved the comfort and power of this car."
        }
      ]
  },
  {
    id: 4,
    name: "Nissan GT-R",
    type: "SPORT",
    rating: 4.7,
    reviews: 250,
    description: "A classic sports car with modern technology and comfort.",
    price: 80,
    originalPrice: 100,
    favorited: false,
    fuelCapacity: "40L",
    transmission: "Manual",
    capacity: "2 People",
    period: "/ day",
    images: {
        main: PC2,
        thumbnails: [R1, R2, R3] // Using same thumbnails for simplicity
      },
    userReviews: [
        {
          name: "Mike Johnson",
          image: Avatar1,
          username: "@mike_j",
          date: "10 September 2022",
          rating: 4.6,
          comment: "I love the car, had a great experience!"
        },
        {
          name: "Emma Brown",
          image: Avatar2,
          username: "@emma_b",
          date: "9 September 2022",
          rating: 4.5,
          comment: "The car was comofortable, may family didn't have a complain"
        }
      ]
  }
];

export const initialRecommendedCars: Car[] = [
  {
    id: 5,
    name: "All-New Rush",
    type: "SUV",
    rating: 4.5,
    reviews: 150,
    description: "A versatile SUV perfect for family trips and adventures.",
    price: 72,
    originalPrice: 80,
    favorited: false,
    fuelCapacity: "50L",
    transmission: "Manual",
    period: "/ day",
    capacity: "2 People",
    images: {
        main: RC1,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Charlie Brown",
          image: "Avatar3",
          username: "@charlie_b",
          date: "10 October 2023",
          rating: 4.0,
          comment: "Great for trips, very comfortable and easy to drive."
        },
        {
          name: "David Wilson",
          image: "Avatar4",
          username: "@david_w",
          date: "9 October 2023",
          rating: 5.0,
          comment: "Spacious and reliable, perfect for family outings."
        }
      ],
  },
  {
    id: 6,
    name: "CR-V",
    type: "SUV",
    rating: 4.7,
    reviews: 200,
    description: "A stylish and comfortable SUV for your daily commute.",
    price: 80,
    originalPrice: 100,
    favorited: true,
    period: "/ day",
    fuelCapacity: "50L",
    transmission: "Manual",
    capacity: "2 People",
    images: {
        main: RC2,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Eve Adams",
          image: "Avatar5",
          username: "@eve_a",
          date: "5 November 2023",
          rating: 5.0,
          comment: "Smooth ride and excellent fuel efficiency."
        },
        {
          name: "Frank Miller",
          image: "Avatar6",
          username: "@frank_m",
          date: "4 November 2023",
          rating: 4.0,
          comment: "Good value for money, very reliable."
        }
      ],
  },
  {
    id: 7,
    name: "All-New Terios",
    type: "SUV",
    rating: 4.6,
    reviews: 180,
    description: "An adventurous SUV ready for any terrain.",
    price: 74,
    originalPrice: 90,
    favorited: false,
    fuelCapacity: "50L",
    period: "/ day",
    transmission: "Manual",
    capacity: "2 People",
    images: {
        main: RC3,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Grace Lee",
          image: "Avatar7",
          username: "@grace_l",
          date: "15 December 2023",
          rating: 4.0,
          comment: "Nice handling and comfortable seats."
        },
        {
          name: "Hank Green",
          image: "Avatar8",
          username: "@hank_g",
          date: "14 December 2023",
          rating: 5.0,
          comment: "Perfect for family adventures, lots of space."
        }
      ],
  },
  {
    id: 8,
    name: "CR-V",
    type: "SUV",
    rating: 4.8,
    reviews: 220,
    description: "A premium SUV with advanced features and comfort.",
    price: 80,
    originalPrice: 100,
    favorited: true,
    fuelCapacity: "50L",
    period: "/ day",
    transmission: "Manual",
    capacity: "2 People",
    images: {
        main: RC4,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Ivy Chen",
          image: "Avatar9",
          username: "@ivy_c",
          date: "20 January 2024",
          rating: 5.0,
          comment: "Love the design and performance, highly recommend!"
        },
        {
          name: "Jack Robinson",
          image: "Avatar10",
          username: "@jack_r",
          date: "19 January 2024",
          rating: 4.0,
          comment: "Reliable and efficient, great for long drives."
        }
      ],
  }
];

export const initialMgCars: Car[] = [
  {
    id: 9,
    name: "MG ZX Exclusive",
    type: "HATCHBACK",
    rating: 4.4,
    reviews: 120,
    description: "A sporty hatchback with excellent performance.",
    price: 76,
    originalPrice: 95,
    favorited: true,
    period: "/ day",
    fuelCapacity: "80L",
    transmission: "Manual",
    capacity: "2 People",
    images: {
        main: RC5,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Kelly Johnson",
          image: "Avatar11",
          username: "@kelly_j",
          date: "25 February 2024",
          rating: 4.0,
          comment: "Stylish and fun to drive around the city."
        },
        {
          name: "Liam Smith",
          image: "Avatar12",
          username: "@liam_s",
          date: "24 February 2024",
          rating: 5.0,
          comment: "Great features for the price, very satisfied."
        }
      ],
  },
  {
    id: 10,
    name: "New MG ZS",
    type: "SUV",
    rating: 4.6,
    reviews: 180,
    description: "A modern SUV with advanced technology and comfort.",
    price: 80,
    originalPrice: 100,
    favorited: false,
    fuelCapacity: "80L",
    period: "/ day",
    transmission: "Manual",
    capacity: "2 People",
    images: {
        main: RC6,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Mia Taylor",
          image: "Avatar13",
          username: "@mia_t",
          date: "1 March 2024",
          rating: 5.0,
          comment: "Super comfortable and spacious interior."
        },
        {
          name: "Noah White",
          image: "Avatar14",
          username: "@noah_w",
          date: "28 February 2024",
          rating: 4.0,
          comment: "Good price and solid performance."
        }
      ],
  },
  {
    id: 11,
    name: "MG ZX Excite",
    type: "HATCHBACK",
    rating: 4.5,
    reviews: 140,
    description: "A compact hatchback perfect for city driving.",
    price: 74,
    originalPrice: 90,
    favorited: true,
    fuelCapacity: "80L",
    period: "/ day",
    transmission: "Manual",
    capacity: "2 People",
    images: {
        main: RC7,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Olivia Brown",
          image: "Avatar15",
          username: "@olivia_b",
          date: "10 March 2024",
          rating: 4.0,
          comment: "Fun to drive and easy to park."
        },
        {
          name: "Paul Davis",
          image: "Avatar16",
          username: "@paul_d",
          date: "9 March 2024",
          rating: 5.0,
          comment: "Excellent car, exceeded my expectations!"
        }
      ],
  },
  {
    id: 12,
    name: "New MG ZS",
    type: "SUV",
    rating: 4.7,
    reviews: 190,
    description: "A reliable SUV designed for adventure and comfort.",
    price: 80,
    originalPrice: 100,
    favorited: false,
    fuelCapacity: "80L",
    period: "/ day",
    transmission: "Manual",
    capacity: "2 People",
    images: {
        main: RC8,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Quinn Lee",
          image: "Avatar17",
          username: "@quinn_l",
          date: "15 March 2024",
          rating: 5.0,
          comment: "Top-notch quality and comfort."
        },
        {
          name: "Rose Kim",
          image: "Avatar18",
          username: "@rose_k",
          date: "14 March 2024",
          rating: 4.0,
          comment: "Very nice ride, good for daily use."
        }
      ],
  },
  // Additional cars from /rentnow/[id]/+page.svelte
  {
    id: 13,
    name: "Koenigsegg",
    type: "SPORT",
    rating: 4.9,
    reviews: 300,
    description: "An extraordinary hypercar with unmatched speed.",
    price: 99,
    originalPrice: 120,
    favorited: true,
    fuelCapacity: "40L",
    transmission: "Manual",
    period: "/ day",
    capacity: "2 People",
    images: {
        main: DC1,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Sam Davis",
          image: "Avatar19",
          username: "@sam_d",
          date: "10 April 2024",
          rating: 5.0,
          comment: "Incredible performance, a dream to drive."
        },
        {
          name: "Tina Turner",
          image: "Avatar20",
          username: "@tina_t",
          date: "9 April 2024",
          rating: 4.0,
          comment: "Fast and exciting, though a bit pricey."
        }
      ],
  },
  {
    id: 14,
    name: "Nissan GT-R",
    type: "SPORT",
    rating: 4.8,
    reviews: 260,
    description: "A thrilling sports car built for speed and agility.",
    price: 80,
    originalPrice: 100,
    favorited: false,
    fuelCapacity: "40L",
    period: "/ day",
    transmission: "Auto",
    capacity: "2 People",
    images: {
        main: DC2,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Uma Patel",
          image: "Avatar21",
          username: "@uma_p",
          date: "15 April 2024",
          rating: 4.0,
          comment: "Smooth drive, handles beautifully."
        },
        {
          name: "Vince Carter",
          image: "Avatar22",
          username: "@vince_c",
          date: "14 April 2024",
          rating: 5.0,
          comment: "Awesome power, absolutely love it!"
        }
      ],
  },
  {
    id: 15,
    name: "Rolls-Royce",
    type: "SEDAN",
    rating: 4.9,
    reviews: 230,
    description: "An elegant sedan offering luxury and performance.",
    price: 96,
    originalPrice: 120,
    favorited: false,
    fuelCapacity: "40L",
    period: "/ day",
    transmission: "Auto",
    capacity: "4 People",
    images: {
        main: DC3,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Wendy Hill",
          image: "Avatar23",
          username: "@wendy_h",
          date: "20 April 2024",
          rating: 5.0,
          comment: "Pure luxury, the best sedan I’ve driven."
        },
        {
          name: "Xander Moore",
          image: "Avatar24",
          username: "@xander_m",
          date: "19 April 2024",
          rating: 4.0,
          comment: "Elegant design, very comfortable."
        }
      ],
  },
  {
    id: 16,
    name: "All New Rush",
    type: "SUV",
    rating: 4.5,
    reviews: 170,
    description: "A robust SUV designed for family adventures.",
    price: 72,
    originalPrice: 80,
    favorited: false,
    fuelCapacity: "50L",
    period: "/ day",
    transmission: "Manual",
    capacity: "6 People",
    images: {
        main: DC4,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Yara Singh",
          image: "Avatar25",
          username: "@yara_s",
          date: "25 April 2024",
          rating: 4.0,
          comment: "Family-friendly with plenty of room."
        },
        {
          name: "Zack Evans",
          image: "Avatar26",
          username: "@zack_e",
          date: "24 April 2024",
          rating: 5.0,
          comment: "Spacious and great for road trips!"
        }
      ],
  },
  {
    id: 17,
    name: "CR-V",
    type: "SUV",
    rating: 4.7,
    reviews: 210,
    description: "A premium SUV with exceptional comfort and style.",
    price: 80,
    originalPrice: 100,
    favorited: true,
    fuelCapacity: "50L",
    period: "/ day",
    transmission: "Auto",
    capacity: "6 People",
    images: {
        main: DC5,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Amy Johnson",
          image: "Avatar27",
          username: "@amy_j",
          date: "1 May 2024",
          rating: 5.0,
          comment: "Great SUV, perfect for long drives."
        },
        {
          name: "Ben Lee",
          image: "Avatar28",
          username: "@ben_l",
          date: "30 April 2024",
          rating: 4.0,
          comment: "Reliable and smooth performance."
        }
      ],
  },
  {
    id: 18,
    name: "All New Terios",
    type: "SUV",
    rating: 4.6,
    reviews: 190,
    description: "An adventurous SUV built for all terrains.",
    price: 74,
    originalPrice: 90,
    favorited: false,
    fuelCapacity: "50L",
    period: "/ day",
    transmission: "Auto",
    capacity: "6 People",
    images: {
        main: DC6,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Cathy Wong",
          image: "Avatar29",
          username: "@cathy_w",
          date: "5 May 2024",
          rating: 4.0,
          comment: "Good for trips, handles well."
        },
        {
          name: "Dan Kim",
          image: "Avatar30",
          username: "@dan_k",
          date: "4 May 2024",
          rating: 5.0,
          comment: "Love it, great for family use!"
        }
      ],
  },
  {
    id: 19,
    name: "MG ZX Exclusive",
    type: "HATCHBACK",
    rating: 4.5,
    reviews: 160,
    description: "A stylish hatchback ideal for urban driving.",
    price: 76,
    originalPrice: 95,
    favorited: false,
    fuelCapacity: "80L",
    period: "/ day",
    transmission: "Auto",
    capacity: "4 People",
    images: {
        main: DC7,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Ella Chen",
          image: "Avatar31",
          username: "@ella_c",
          date: "10 May 2024",
          rating: 5.0,
          comment: "Cool design, really enjoy driving it."
        },
        {
          name: "Finn Parker",
          image: "Avatar32",
          username: "@finn_p",
          date: "9 May 2024",
          rating: 4.0,
          comment: "Nice ride, good for the city."
        }
      ],
  },
  {
    id: 20,
    name: "New MG ZS",
    type: "SUV",
    rating: 4.7,
    reviews: 200,
    description: "A spacious SUV with modern features.",
    price: 80,
    originalPrice: 100,
    favorited: false,
    fuelCapacity: "80L",
    period: "/ day",
    transmission: "Auto",
    capacity: "6 People",
    images: {
        main: "DC8",
        thumbnails: ["R1", "R2", "R3"]
      },
      userReviews: [
        {
          name: "Gina Lopez",
          image: "Avatar33",
          username: "@gina_l",
          date: "15 May 2024",
          rating: 4.0,
          comment: "Comfortable and easy to drive."
        },
        {
          name: "Hank Adams",
          image: "Avatar34",
          username: "@hank_a",
          date: "14 May 2024",
          rating: 5.0,
          comment: "Great value, highly recommend."
        }
      ],
  },
  {
    id: 21,
    name: "MG ZX Excite",
    type: "HATCHBACK",
    rating: 4.6,
    reviews: 150,
    description: "A dynamic hatchback for an exciting drive.",
    price: 74,
    originalPrice: 90,
    favorited: true,
    fuelCapacity: "80L",
    period: "/ day",
    transmission: "Auto",
    capacity: "4 People",
    images: {
        main: DC9,
        thumbnails: [R1, R2, R3]
      },
      userReviews: [
        {
          name: "Iris Young",
          image: "Avatar35",
          username: "@iris_y",
          date: "20 May 2024",
          rating: 5.0,
          comment: "Super fun to drive, love the style!"
        },
        {
          name: "Jon Harris",
          image: "Avatar36",
          username: "@jon_h",
          date: "19 May 2024",
          rating: 4.0,
          comment: "Good car, performs well."
        }
      ],
  }
];

// Create the stores
 let popularCars = $state<Car[]>(initialPopularCars);
 let recommendedCars = $state<Car[]>(initialRecommendedCars);
 let mgCars = $state<Car[]>(initialMgCars);


// Derived store for all cars
export let allCars = $state(
  [popularCars, recommendedCars, mgCars]
);

// Store for total number of cars
export let totalCarCount = $state(
  allCars
);

// Action to toggle favorite
export function toggleFavorite(carId: number): void {
  popularCars = popularCars.map(car => 
    car.id === carId ? {...car, favorited: !car.favorited} : car
  );
  recommendedCars = recommendedCars.map(car => 
    car.id === carId ? {...car, favorited: !car.favorited} : car
  );
  mgCars = mgCars.map(car => 
    car.id === carId ? {...car, favorited: !car.favorited} : car
  );
}

// Action to filter cars by type
export function filterCarsByType(type: string) {
  return allCars.flat().filter(car => car.type === type);
}

// Action to filter cars by price range
export function filterCarsByPriceRange(minPrice: number, maxPrice: number) {
  return allCars.flat().filter(car => car.price >= minPrice && car.price <= maxPrice);
}

// Get all favorited cars
export function getFavoritedCars() {
  return allCars.flat().filter(car => car.favorited);
}

// Action to add new cars
export function addCar(car: Car, category: 'popular' | 'recommended' | 'mg'): void {
  switch(category) {
    case 'popular':
      popularCars = [...popularCars, car];
      break;
    case 'recommended':
      recommendedCars = [...recommendedCars, car];
      break;
    case 'mg':
      mgCars = [...mgCars, car];
      break;
  }
}