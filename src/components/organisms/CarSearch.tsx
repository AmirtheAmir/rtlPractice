"use client";

import Heading from "../atoms/Heading";
import SearchBar from "../molecules/SearchBar";
import CarCard from "./CarCard";
import { useCarSearch } from "@/hooks/useCarSearch";

export default function CarSearch() {
  const { text, setText, query, results, searched, search } = useCarSearch();

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="text-center">
        <Heading>
          {results.length > 0 ? `Car Search = ${query}` : "Car Search"}
        </Heading>
      </div>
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
