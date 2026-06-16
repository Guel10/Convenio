'use client';

import { Trash2 } from "lucide-react";

export default function TrashPage() {
  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <div className="flex items-center gap-3 mb-8">
        <Trash2 className="w-7 h-7 text-gray-500" />
        <h1 className="text-3xl font-extrabold text-gray-900">Lixeira</h1>
      </div>

      <div className="bg-white rounded-2xl shadow border border-gray-100 p-10 flex flex-col items-center justify-center text-center gap-4">
        <Trash2 className="w-16 h-16 text-gray-300" />
        <p className="text-gray-500 text-lg">A lixeira está vazia.</p>
        <p className="text-gray-400 text-sm">Itens excluídos aparecerão aqui.</p>
      </div>
    </div>
  );
}
