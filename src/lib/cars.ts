export type Car = {
  name: string;
  brand: string;
  speed: string;
  gearbox: string;
  color: string;
  weight: string;
};

// Our tiny local "database"
export const cars: Car[] = [
  { name: "Civic", brand: "Honda", speed: "220 km/h", gearbox: "Manual", color: "Red", weight: "1300 kg" },
  { name: "Mustang", brand: "Ford", speed: "250 km/h", gearbox: "Automatic", color: "Blue", weight: "1700 kg" },
  { name: "Golf", brand: "Volkswagen", speed: "210 km/h", gearbox: "Manual", color: "White", weight: "1250 kg" },
];
