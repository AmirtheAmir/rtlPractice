"use server";

import { cars, type Car } from "@/lib/cars";

// Matches the search text against either the car name or the brand
export async function findCars(text: string): Promise<Car[]> {
  const search = text.trim().toLowerCase();
  if (!search) return [];
  return cars.filter(
    (car) =>
      car.name.toLowerCase() === search || car.brand.toLowerCase() === search,
  );
}
