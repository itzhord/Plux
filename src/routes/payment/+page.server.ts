import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {
    initialMgCars,
    initialPopularCars,
    initialRecommendedCars,
    type Car
} from '$lib/carStore.svelte';

const allCars: Car[] = [
    ...initialPopularCars,
    ...initialRecommendedCars,
    ...initialMgCars
];

const addOnCatalog = {
    protection: { label: 'Full protection', pricePerDay: 18 },
    driver: { label: 'Additional driver', pricePerDay: 12 },
    delivery: { label: 'Hotel delivery', pricePerDay: 20 }
} as const;

const formatDate = (value: string | null, fallback: string) => value ?? fallback;

export const load = (async ({ url }) => {
    const carId = Number.parseInt(url.searchParams.get('car') ?? '', 10);

    if (!Number.isFinite(carId)) {
        throw redirect(307, '/rents');
    }

    const car = allCars.find((item) => item.id === carId);

    if (!car) {
        error(404, 'Car not found');
    }

    const pickupDate = formatDate(url.searchParams.get('pickupDate'), new Date().toISOString().slice(0, 10));
    const dropoffDefault = new Date();
    dropoffDefault.setDate(dropoffDefault.getDate() + 1);
    const dropoffDate = formatDate(url.searchParams.get('dropoffDate'), dropoffDefault.toISOString().slice(0, 10));
    const pickupTime = formatDate(url.searchParams.get('pickupTime'), '10:00');
    const dropoffTime = formatDate(url.searchParams.get('dropoffTime'), '10:00');
    const pickupLocation = formatDate(url.searchParams.get('pickupLocation'), '');
    const dropoffLocation = formatDate(url.searchParams.get('dropoffLocation'), '');
    const extras = (url.searchParams.get('extras') ?? '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
        .filter((item): item is keyof typeof addOnCatalog => item in addOnCatalog);

    const start = new Date(`${pickupDate}T00:00:00`);
    const end = new Date(`${dropoffDate}T00:00:00`);
    const rentalDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / 86400000) || 1);
    const baseTotal = car.price * rentalDays;
    const addOnTotal = extras.reduce(
        (total, item) => total + addOnCatalog[item].pricePerDay * rentalDays,
        0
    );
    const serviceFee = Math.max(18, Math.round(baseTotal * 0.12));

    return {
        car,
        booking: {
            pickupLocation,
            dropoffLocation,
            pickupDate,
            dropoffDate,
            pickupTime,
            dropoffTime,
            rentalDays,
            extras
        },
        pricing: {
            baseTotal,
            addOnTotal,
            serviceFee,
            total: baseTotal + addOnTotal + serviceFee
        },
        addOnCatalog
    };
}) satisfies PageServerLoad;