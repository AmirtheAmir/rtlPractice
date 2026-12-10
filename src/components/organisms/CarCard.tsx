import DetailRow from "../molecules/DetailRow";
import type { Car } from "@/lib/cars";

export default function CarCard({ car }: { car: Car }) {
  return (
    <div className="w-full rounded-xl border-2 border-gray-300 p-4 dark:border-gray-700 leading-8">
      <DetailRow label="Name" value={car.name} />
      <DetailRow label="Brand" value={car.brand} />
      <DetailRow label="Speed" value={car.speed} />
      <DetailRow label="Gearbox" value={car.gearbox} />
      <DetailRow label="Color" value={car.color} />
      <DetailRow label="Weight" value={car.weight} />
    </div>
  );
}
