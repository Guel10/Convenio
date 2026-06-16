'use client';

import { useState } from "react";
// Importando componentes modulares
import HomeSearch from "@/components/forms/HomeSearch"; // Assumindo que você tem o HomeSearch
import PeriodDropdown from "@/components/forms/PeriodDropdown"; // Assumindo que você tem o PeriodDropdown
import StatusCard from "@/components/dashboard/StatusCard"; // Assumindo que você tem o StatusCard


// Interface de Tipagem para os Cartões de Resumo
interface DashboardSummaryItem {
  title: string;
  count: number;
  dotColor: 'red' | 'green' | 'orange' | 'purple';
}


/* ============================
  PÁGINA PRINCIPAL DO DASHBOARD
============================ */
function ConvFlowDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("Últimos 30 dias");
  const [searchQuery, setSearchQuery] = useState("");

  const periods = ["Últimos 7 dias", "Últimos 15 dias", "Últimos 30 dias", "Últimos 90 dias", "Personalizar"];

  // DADOS DE RESUMO PARA O DASHBOARD
  // Estes dados são definidos com a interface DashboardSummaryItem, resolvendo o erro de tipagem.
  const summaryData: DashboardSummaryItem[] = [
    { title: "Total de Convênios", count: 25, dotColor: "purple" },
    { title: "Ativos (Em Dia)", count: 18, dotColor: "green" },
    { title: "Quase Vencendo", count: 4, dotColor: "orange" },
    { title: "Vencidos (Expirados)", count: 3, dotColor: "red" },
  ];

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      
      {/* 1. Cabeçalho e Botão Novo */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-purple-700">Convênios - Vencimento</h2>
        <button className="flex items-center gap-2 bg-purple-700 text-white px-6 py-2 rounded-full hover:bg-purple-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Novo
        </button>
      </div>
      
      {/* 2. Barra de Pesquisa e Seletor de Período (Modularizados) */}
      <div className="flex justify-between items-center mb-6">
        {/* Barra de Pesquisa */}
        <div className="w-1/2">
          <HomeSearch 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>
        {/* Seletor de Período */}
        <div className="w-1/4">
          <PeriodDropdown
            selectedPeriod={selectedPeriod}
            setSelectedPeriod={setSelectedPeriod}
            periods={periods}
          />
        </div>
      </div>
      
      {/* 3. Cartões de Status (Modularizados) */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {summaryData.map((item, index) => (
          <StatusCard 
            key={index} 
            title={item.title} 
            count={item.count} 
            dotColor={item.dotColor} 
          />
        ))}
      </div>

      {/* 4. Cabeçalho da Tabela - Exemplo simples, a tabela real seria um componente à parte */}
      <h3 className="text-xl font-bold text-gray-800 mb-4 pt-4 border-t border-gray-200">Visão Geral Detalhada</h3>
      <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
        <div className="grid grid-cols-4 gap-6 mb-4 text-sm font-semibold text-gray-600">
          <p>Nome do convênio</p>
          <p>Status</p>
          <p>Setor Responsável</p>
          <p>Ações</p>
        </div>
        
        {/* Adicione aqui um componente de lista (ex: ConvenioRowList) para o conteúdo real do dashboard */}
        <div className="text-center py-6 text-gray-500 italic">
            {/* Aqui entraria a lista principal de convênios do dashboard */}
            Aguardando a lista de convênios completa para esta página.
        </div>
      </div>

    </div>
  );
}

export default ConvFlowDashboard;
