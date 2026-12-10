"use client";

import SearchBar from "../molecules/SearchBar";
import CarCard from "./CarCard";
import { useCarSearch } from "@/hooks/useCarSearch";

export default function CarSearch() {
  const { text, setText, results, searched, search } = useCarSearch();

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <SearchBar value={text} onChange={setText} onSearch={search} />
      {results.map((car) => (
        <CarCard key={car.name} car={car} />
      ))}
      {searched && results.length === 0 && (
        <p className="text-center">
          There is no car in the db with that name or brand.
        </p>
      )}
    </div>
  );
}
