"use client";

import { useState } from "react";
import TableEditor from "@/components/TableEditor";
import SearchBar from "@/components/SearchBar";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <div className="mb-6">
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>

        <TableEditor searchQuery={searchQuery} />
      </div>
    </div>
  );
}
