"use client";

import { useState } from "react";
import { findCars } from "@/app/actions";
import type { Car } from "@/lib/cars";

export function useCarSearch() {
  const [text, setText] = useState("");
  const [results, setResults] = useState<Car[]>([]);
  const [searched, setSearched] = useState(false);

  async function search() {
    setResults(await findCars(text));
    setSearched(true);
  }

  return { text, setText, results, searched, search };
}
