"use client";

import { useState, useEffect } from "react";
import { Search, Loader2, AlertCircle } from "lucide-react";

/* ============================
   TIPOS E INTERFACES
============================ */
interface Convenio {
  id: number;
  nome: string;
  data: string;
  dias: string;
  status: "Em dia" | "Quase vencendo" | "Vencido";
  cor: "green" | "orange" | "red";
}

interface Estatisticas {
  total: number;
  ativos: number;
  expirados: number;
  emDia: number;
  quaseVencendo: number;
}

/* ============================
   PÁGINA TOTAL COM API
============================ */
export default function ConvFlowTotal() {
  const [selectedPeriod, setSelectedPeriod] = useState("30 dias");
  const [searchQuery, setSearchQuery] = useState("");
  const [convenios, setConvenios] = useState<Convenio[]>([]);
  const [estatisticas, setEstatisticas] = useState<Estatisticas>({
    total: 0,
    ativos: 0,
    expirados: 0,
    emDia: 0,
    quaseVencendo: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Função para buscar convênios da API
  const fetchConvenios = async () => {
    try {
      setLoading(true);
      setError(null);

      // Construir URL com query parameters
      const params = new URLSearchParams();
      
      if (searchQuery) {
        params.append('search', searchQuery);
      }
      
      // Mapear período selecionado para o formato da API
      if (selectedPeriod === "Últimos 7 dias") {
        params.append('periodo', '7dias');
      } else if (selectedPeriod === "15 dias") {
        params.append('periodo', '15dias');
      } else if (selectedPeriod === "30 dias") {
        params.append('periodo', '30dias');
      }

      const url = `/api/convenios?${params.toString()}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Erro ao buscar convênios');
      }

      const data = await response.json();
      
      if (data.success) {
        setConvenios(data.data.convenios);
        setEstatisticas(data.data.estatisticas);
      } else {
        throw new Error(data.error || 'Erro desconhecido');
      }
      
    } catch (err) {
      console.error('Erro ao buscar convênios:', err);
      setError('Não foi possível carregar os convênios. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  // Buscar dados ao montar o componente e quando filtros mudarem
  useEffect(() => {
    // Debounce para search
    const timeoutId = setTimeout(() => {
      fetchConvenios();
    }, 500);

    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, selectedPeriod]);

  // Função para retry em caso de erro
  const handleRetry = () => {
    fetchConvenios();
  };

  return (
    <div className="p-10">
      <div className="mb-6 flex justify-between items-center">
        <button className="bg-purple-700 text-white px-6 py-2 rounded-full hover:bg-purple-800 transition">
          + Adicionar
        </button>

        <div className="relative w-1/2">
          <input
            type="text"
            placeholder="Pesquisar..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-3 pl-12 text-gray-700 bg-white border-2 border-purple-300 rounded-xl shadow-md focus:outline-none focus:border-purple-700 focus:ring-2 focus:ring-purple-200 transition"
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-700" />
        </div>
      </div>

      <div className="flex gap-3 mb-6">
        {["Período", "Últimos 7 dias", "15 dias", "30 dias", "Personalizar"].map((label) => (
          <button
            key={label}
            onClick={() => setSelectedPeriod(label)}
            disabled={label === "Personalizar"}
            className={`px-4 py-2 rounded-md border text-sm font-medium transition ${
              selectedPeriod === label
                ? "bg-purple-700 text-white border-purple-700"
                : "bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200"
            } ${label === "Personalizar" ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-purple-700 rounded-full"></div>
            <h4 className="font-semibold text-gray-900">Total de convênios</h4>
          </div>
          {loading ? (
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-purple-700" />
          ) : (
            <p className="text-3xl font-bold text-gray-900">{estatisticas.total}</p>
          )}
        </div>

        <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <h4 className="font-semibold text-gray-900">Ativos</h4>
          </div>
          {loading ? (
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-green-500" />
          ) : (
            <p className="text-3xl font-bold text-gray-900">{estatisticas.ativos}</p>
          )}
        </div>

        <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <h4 className="font-semibold text-gray-900">Expirados</h4>
          </div>
          {loading ? (
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-red-500" />
          ) : (
            <p className="text-3xl font-bold text-gray-900">{estatisticas.expirados}</p>
          )}
        </div>
      </div>

      {/* Estado de Erro */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-600" />
            <div>
              <p className="font-semibold text-red-900">Erro ao carregar dados</p>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
          <button
            onClick={handleRetry}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* Cabeçalho da Tabela */}
      <div className="grid grid-cols-4 gap-6 mb-4 text-sm font-semibold text-gray-900 px-4">
        <p>Nome dos convênios</p>
        <p>Data de convênios</p>
        <p>Dias restantes</p>
        <p>Status</p>
      </div>

      {/* Lista de Convênios */}
      <div className="space-y-4">
        {loading ? (
          // Skeleton Loading
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="bg-gray-100 border border-gray-200 rounded-2xl px-6 py-4 grid grid-cols-4 items-center animate-pulse"
              >
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                <div className="h-6 bg-gray-300 rounded-full w-24"></div>
              </div>
            ))}
          </div>
        ) : convenios.length === 0 ? (
          // Mensagem quando não há resultados
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Nenhum convênio encontrado</p>
            <p className="text-gray-400 text-sm mt-2">
              Tente ajustar os filtros de busca
            </p>
          </div>
        ) : (
          // Lista de convênios
          convenios.map((conv) => (
            <div
              key={conv.id}
              className="bg-white border border-gray-300 rounded-2xl shadow-sm px-6 py-4 grid grid-cols-4 items-center hover:shadow-md transition"
            >
              <p className="text-gray-900 font-medium">{conv.nome}</p>
              <p className="text-gray-800">{conv.data}</p>
              <p
                className={`font-semibold ${
                  conv.cor === "green"
                    ? "text-green-600"
                    : conv.cor === "orange"
                    ? "text-orange-600"
                    : "text-red-600"
                }`}
              >
                {conv.dias}
              </p>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium text-center ${
                  conv.cor === "green"
                    ? "bg-green-100 text-green-700"
                    : conv.cor === "orange"
                    ? "bg-orange-100 text-orange-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {conv.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

