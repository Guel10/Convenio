'use client';

import { useState } from "react";
// Importando componentes modulares
import HomeSearch from "@/components/forms/HomeSearch";
import PeriodDropdown from "@/components/forms/PeriodDropdown";
import StatusCard from "@/components/dashboard/StatusCard";

// Importando o componente ConvenioList E a interface Convenio exportada dele.
// Isso garante que o tipo Convenio seja o mesmo em ambos os arquivos, resolvendo o erro de tipagem.
import ConvenioList, { Convenio } from "@/components/list/ConvenioList";


/* ============================
  PÁGINA ABERTOS (Modularizada)
============================ */
function ConvFlowAbertos() {
  const [selectedPeriod, setSelectedPeriod] = useState("Últimos 30 dias");
  const [searchQuery, setSearchQuery] = useState("");

  const periods = ["Últimos 7 dias", "Últimos 15 dias", "Últimos 30 dias", "Últimos 90 dias", "Personalizar"];

  // Dados de convênios (Tipados com a interface Convenio importada)
  const convenios: Convenio[] = [
    { nome: "Convênio Hospital São Lucas", data: "10/11/2025", dias: "12 dias", status: "Aberto", cor: "green" },
    { nome: "Convênio Prefeitura Municipal de SP", data: "05/12/2025", dias: "37 dias", status: "Aberto", cor: "green" },
    { nome: "Convênio Universidade Federal", data: "01/11/2025", dias: "3 dias", status: "Quase vencendo", cor: "orange" },
    { nome: "Convênio Startup Tech Solutions", data: "25/01/2026", dias: "82 dias", status: "Aberto", cor: "green" },
    { nome: "Convênio Clínica Odontológica Sorriso", data: "15/10/2025", dias: "Vencido", status: "Vencido", cor: "red" },
  ];

  // Filtra os convênios com base na busca (o tipo é inferido automaticamente)
  const filteredConvenios = convenios.filter(conv =>
    conv.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.status.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  // Cálculo dos totais para os cartões de status
  const totalAbertos = convenios.length;
  const quaseVencendo = convenios.filter(c => c.status === "Quase vencendo").length;


  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-extrabold text-gray-900 mb-6">
        Convênios Abertos
      </h1>

      <div className="flex justify-between items-center mb-6">
        <button className="bg-purple-700 text-white px-6 py-2 rounded-full hover:bg-purple-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
          + Adicionar Novo
        </button>
        {/* 1. BARRA DE PESQUISA (Modularizada) - Usando o HomeSearch, mas estilizado para ser menor aqui */}
        <div className="w-1/2">
          <HomeSearch 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        </div>
      </div>
      
      {/* 2. SELETOR DE PERÍODO (Modularizado) */}
      <div className="mb-6">
        <PeriodDropdown
          selectedPeriod={selectedPeriod}
          setSelectedPeriod={setSelectedPeriod}
          periods={periods}
        />
      </div>


      {/* 3. CARTÕES DE STATUS (Modularizado com StatusCard) */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <StatusCard 
            title="Total Abertos" 
            count={totalAbertos} 
            dotColor="green"
        />
        <StatusCard 
            title="Quase Vencendo" 
            count={quaseVencendo} 
            dotColor="orange"
        />
      </div>

      {/* 4. LISTA DE CONVÊNIOS (Modularizada) */}
      <div className="bg-white rounded-2xl shadow-xl p-0 border border-gray-100">
        <ConvenioList filteredConvenios={filteredConvenios} />
      </div>

    </div>
  );
}

export default ConvFlowAbertos;
