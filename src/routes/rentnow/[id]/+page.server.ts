import { error } from '@sveltejs/kit';
import {
  initialMgCars,
  initialPopularCars,
  initialRecommendedCars,
  type Car
} from '$lib/carStore.svelte';

const allCars: Car[] = [...initialPopularCars, ...initialRecommendedCars, ...initialMgCars];

const addOnCatalog = {
	protection: { label: 'Full protection', pricePerDay: 18 },
	driver: { label: 'Additional driver', pricePerDay: 12 },
	delivery: { label: 'Hotel delivery', pricePerDay: 20 }
} as const;

export const load = async ({ params }: { params: { id: string } }) => {
  const carId = Number.parseInt(params.id, 10);

  if (!Number.isFinite(carId)) {
    throw error(404, 'Car not found');
  }

  const car = allCars.find((item) => item.id === carId);

  if (!car) {
    throw error(404, 'Car not found');
  }

  const relatedCars = allCars
    .filter((item) => item.id !== car.id && item.type === car.type)
    .slice(0, 3);

  const fallbackCars = relatedCars.length ? relatedCars : allCars.filter((item) => item.id !== car.id).slice(0, 3);

  const pickupDate = new Date();
  const dropoffDate = new Date();
  dropoffDate.setDate(dropoffDate.getDate() + 1);

  const serviceFee = Math.max(18, Math.round(car.price * 0.12));

  return {
    car,
    relatedCars: fallbackCars,
    addOnCatalog,
    booking: {
      pickupLocation: '',
      dropoffLocation: '',
      pickupDate: pickupDate.toISOString().slice(0, 10),
      dropoffDate: dropoffDate.toISOString().slice(0, 10),
      pickupTime: '10:00',
      dropoffTime: '10:00',
      extras: [] as string[]
    },
    pricing: {
      baseTotal: car.price,
      addOnTotal: 0,
      serviceFee,
      total: car.price + serviceFee
    }
  };
};
