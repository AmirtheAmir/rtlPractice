import type { Car } from "@/lib/cars";

// Fake cars used only in tests
export const mockCars: Car[] = [
  { name: "Model S", brand: "Tesla", speed: "320 km/h", gearbox: "Automatic", color: "Black", weight: "2100 kg" },
  { name: "Corolla", brand: "Toyota", speed: "190 km/h", gearbox: "Manual", color: "Silver", weight: "1350 kg" },
];
