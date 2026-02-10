/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useMemo } from "react";
import { Search } from "lucide-react";

/* ============================
   PÁGINA INÍCIO — Com Filtros Funcionando
============================ */
function ConvFlowInicio() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("Últimos 30 dias");
  const [searchQuery, setSearchQuery] = useState("");

  const periods = ["Últimos 7 dias", "Últimos 15 dias", "Últimos 30 dias", "Últimos 90 dias"];

  // DADOS DE EXEMPLO (você pode substituir por API futuramente)
  const convenios = [
    { id: 1, nome: "Empresa A", status: "Ativo", local: "Cohama" },
    { id: 2, nome: "Empresa B", status: "Vencido", local: "Centro" },
    { id: 3, nome: "Empresa C", status: "A Vencer", local: "Calhau" },
    { id: 4, nome: "Empresa D", status: "Ativo", local: "Renascença" },
  ];

  // FILTROS APLICADOS
  const filteredConvenios = useMemo(() => {
    return convenios.filter((c) => {
      const matchesSearch = c.nome.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [convenios, searchQuery]);

  return (
    <div className="p-10">
      {/* ================= PESQUISA ================= */}
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar convênio, empresa ou representante..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 py-4 pl-12 text-gray-700 bg-white border-2 border-purple-300 rounded-xl shadow-md focus:outline-none focus:border-purple-700 focus:ring-2 focus:ring-purple-200 transition"
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-700" />
        </div>
      </div>

      {/* ================= HEADER DOS CONVÊNIOS ================= */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-2xl font-bold mb-4 text-purple-700">Convênios</h3>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {["Vencimento", "Quase Vencido", "Total"].map((label) => (
            <div
              key={label}
              className="bg-purple-700 text-white rounded-lg p-4 text-center shadow-md"
            >
              <h4 className="font-semibold">{label}</h4>
              <p className="text-2xl mt-2">30</p>
            </div>
          ))}
        </div>

        {/* ================= PERÍODO ================= */}
        <div className="flex items-center justify-between mb-6">
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 bg-gray-200 border border-gray-300 rounded-lg shadow-sm hover:bg-gray-300 transition"
            >
              <span>{selectedPeriod}</span>
              <span className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>

            {isDropdownOpen && (
              <div className="absolute z-10 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg">
                {periods.map((period) => (
                  <button
                    key={period}
                    onClick={() => {
                      setSelectedPeriod(period);
                      setIsDropdownOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 transition ${
                      selectedPeriod === period
                        ? "bg-purple-700 text-white"
                        : "hover:bg-purple-100 hover:text-purple-700 text-gray-700"
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ================= CARDS DE STATUS ================= */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-purple-700 text-white rounded-lg p-4 text-center shadow-md">
            <h4 className="font-semibold">Expirados</h4>
            <p className="text-2xl mt-2">30</p>
          </div>

          <div className="bg-white border-2 border-purple-300 rounded-lg p-4 text-center shadow-md">
            <h4 className="font-semibold text-purple-700">Abertos</h4>
            <p className="text-2xl mt-2 text-purple-700">30</p>
          </div>
        </div>

        {/* ================= BOTÃO ADICIONAR ================= */}
        <div className="bg-gray-100 rounded-xl p-6 flex flex-col items-center justify-center border border-gray-300">
          <p className="mb-3 text-gray-700">Adicionar convênio</p>
          <button className="bg-purple-700 text-white px-6 py-2 rounded-full hover:bg-purple-800 transition">
            + Adicionar
          </button>
        </div>
      </div>

      {/* ================= RESULTADO FILTRADO ================= */}
      <div className="mt-10 bg-white p-6 rounded-xl shadow-md border border-purple-200">
        <h3 className="text-xl font-bold text-purple-700 mb-4">Resultado da Pesquisa</h3>

        {filteredConvenios.length === 0 ? (
          <p className="text-gray-600">Nenhum convênio encontrado.</p>
        ) : (
          <ul className="space-y-3">
            {filteredConvenios.map((c) => (
              <li key={c.id} className="p-4 bg-white border rounded-lg shadow-sm">
                <p><strong>Nome:</strong> {c.nome}</p>
                <p><strong>Status:</strong> {c.status}</p>
                <p><strong>Local:</strong> {c.local}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ConvFlowInicio;
