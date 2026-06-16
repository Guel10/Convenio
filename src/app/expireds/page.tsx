'use client';

import { useState } from "react";
// Importações usando a convenção de alias (@/) para os novos subcomponentes
import SearchAndAddHeader from "@/components/forms/SearchAndAddHeader";
import PeriodSelectorTabs from "@/components/forms/PeriodSelectorTabs";
import StatusCard from "@/components/dashboard/StatusCard";
import ConvênioRow from "@/components/dashboard/ConvenioRow";

/* ============================
  PÁGINA QUASE VENCIDO
============================ */
function ConvFlowQuaseVencido() {
  const [selectedPeriod, setSelectedPeriod] = useState("30 dias");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Dados de convênios (Simulação)
  const convenios = [
    { nome: "Convênio Universidade", data: "01/11/2025", dias: "3 dias", status: "Quase vencendo", cor: "orange" },
    { nome: "Convênio Secretaria de Saúde", data: "15/11/2025", dias: "17 dias", status: "Quase vencendo", cor: "orange" },
    { nome: "Convênio Hospital Regional", data: "08/11/2025", dias: "10 dias", status: "Quase vencendo", cor: "orange" },
    { nome: "Convênio Empresarial XYZ", data: "12/11/2025", dias: "14 dias", status: "Quase vencendo", cor: "orange" },
    { nome: "Convênio Laboratório ABC", data: "03/11/2025", dias: "5 dias", status: "Quase vencendo", cor: "orange" },
  ];

  // Filtra os convênios com base na busca
  const filteredConvenios = convenios.filter(conv => 
    conv.nome.toLowerCase().includes(searchQuery.toLowerCase()) || 
    conv.status.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Cálculos para os cartões de status
  const totalConvenios = filteredConvenios.length;
  const atencaoUrgente = filteredConvenios.filter(c => parseInt(c.dias.replace(' dias', '')) <= 7).length;
  const monitorar = totalConvenios - atencaoUrgente;
  
  const periodosDisponiveis = ["Todos", "Últimos 7 dias", "15 dias", "30 dias", "Personalizar"];

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-8">
        Monitoramento de Convênios
      </h1>

      {/* 1. CABEÇALHO E BUSCA */}
      <SearchAndAddHeader 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* 2. SELEÇÃO DE PERÍODO */}
      <PeriodSelectorTabs 
        selectedPeriod={selectedPeriod}
        setSelectedPeriod={setSelectedPeriod}
        periods={periodosDisponiveis}
      />

      {/* 3. CARTÕES DE STATUS */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <StatusCard
          title="Total Quase Vencendo" 
          count={totalConvenios} 
          dotColor="orange"
        />
        <StatusCard 
          title="Atenção Urgente (< 7 dias)" 
          count={atencaoUrgente} 
          dotColor="red"
        />
        <StatusCard 
          title="Monitorar (> 7 dias)" 
          count={monitorar} 
          dotColor="yellow"
        />
      </div>
      
      {/* 4. CABEÇALHO DA TABELA */}
      <div className="grid grid-cols-4 gap-6 mb-4 text-sm font-semibold text-gray-700 border-b border-gray-300 pb-2 px-2">
        <p>Nome dos convênios</p>
        <p>Data de vencimento</p>
        <p>Dias restantes</p>
        <p>Status</p>
      </div>

      {/* 5. LISTA DE CONVÊNIOS */}
      <div className="space-y-4">
        {filteredConvenios.map((conv, i) => (
          <ConvênioRow 
            key={i} 
            conv={conv} 
          />
        ))}
      </div>
      
      {filteredConvenios.length === 0 && (
          <p className="text-center text-gray-500 mt-8 p-4 bg-white rounded-xl shadow-inner">
              Nenhum convênio encontrado com o termo &quot;{searchQuery}&quot;.
          </p>
      )}
    </div>
  );
}

export default ConvFlowQuaseVencido;
