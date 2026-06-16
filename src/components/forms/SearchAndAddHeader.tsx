'use client';

import { Search } from "lucide-react";

interface SearchAndAddHeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export default function SearchAndAddHeader({ searchQuery, setSearchQuery }: SearchAndAddHeaderProps) {
  return (
    <div className="flex justify-between items-center mb-6">
      <button className="flex items-center gap-2 bg-purple-700 text-white px-6 py-2 rounded-full hover:bg-purple-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
        <span className="text-lg font-bold">+</span>
        Adicionar Novo
      </button>
      <div className="relative w-1/2">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Pesquisar convênio..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
      </div>
    </div>
  );
}
