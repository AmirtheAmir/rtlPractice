"use client";

import { useState } from "react";
import { findCars } from "@/app/actions";
import type { Car } from "@/lib/cars";

export function useCarSearch() {
  const [text, setText] = useState("");
  const [results, setResults] = useState<Car[]>([]);
  const [searched, setSearched] = useState(false);

  // the text that was searched, so typing afterwards doesn't change the title
  const [query, setQuery] = useState("");

  async function search() {
    setResults(await findCars(text));
    setQuery(text.trim());
    setSearched(true);
  }

  return { text, setText, query, results, searched, search };
}
