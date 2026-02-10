"use client";

import { useState } from "react";
import {
  Home,
  Calendar,
  FolderOpen,
  FileText,
  AlertTriangle,
  Trash2,
  Plus,
  Search,
  RotateCcw, 
  XCircle,  
} from "lucide-react";

/* ============================
   PÁGINA INÍCIO (Conteúdo original da Homepage)
============================ */
function ConvFlowInicio() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("Últimos 30 dias");
  const [searchQuery, setSearchQuery] = useState("");

  const periods = ["Últimos 7 dias", "Últimos 15 dias", "Últimos 30 dias", "Últimos 90 dias"];

  return (
    <div className="p-10">
      <div className="mb-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Buscar convênio, empresa ou representante..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-6 
py-4 pl-12 text-gray-700 bg-white border-2 border-purple-300 rounded-xl shadow-md focus:outline-none focus:border-purple-700 focus:ring-2 focus:ring-purple-200 transition"
          />
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-700" />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-2xl font-bold mb-4 text-purple-700">Convênios</h3>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {["Vencimento", 
"Quase Vencido", "Total"].map((label) => (
            <div key={label} className="bg-purple-700 text-white rounded-lg p-4 text-center shadow-md">
              <h4 className="font-semibold">{label}</h4>
              <p className="text-2xl mt-2">30</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mb-6">
    
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 bg-gray-200 border border-gray-300 rounded-lg shadow-sm hover:bg-gray-300 transition"
            >
            
              <span>{selectedPeriod}</span>
              <span className={`transition-transform ${isDropdownOpen ?
"rotate-180" : ""}`}>▼</span>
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

        <div className="bg-gray-100 rounded-xl p-6 flex flex-col items-center justify-center border border-gray-300">
          <p className="mb-3 text-gray-700">Adicionar convênio</p>
         
             <button className="bg-purple-700 text-white px-6 py-2 rounded-full hover:bg-purple-800 transition">
              + Adicionar
            </button>
        </div>
      </div>
    </div>
  );
}

/* ============================
   PÁGINA ABERTOS
============================ */
function ConvFlowAbertos() {
  const [selectedPeriod, setSelectedPeriod] = useState("Últimos 30 dias");
  const [searchQuery, setSearchQuery] = useState("");

  // Dados de convênios para ABERTOS
  const convenios = [
    { nome: "Convênio Hospital São Lucas", data: "10/11/2025", dias: "12 dias", status: "Aberto", cor: "green" },
    { nome: "Convênio Prefeitura", data: "05/12/2025", dias: "37 dias", status: "Aberto", cor: "green" },
    { nome: "Convênio Universidade", data: "01/11/2025", dias: "3 dias", status: "Quase vencendo", cor: "orange" },
  ];
  // Filtra os convênios com base na busca
  const filteredConvenios = convenios.filter(conv => 
    conv.nome.toLowerCase().includes(searchQuery.toLowerCase()) || 
    conv.status.toLowerCase().includes(searchQuery.toLowerCase())
  );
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
            className={`px-4 py-2 rounded-md border text-sm font-medium transition ${
              selectedPeriod === label
             
                    ? "bg-purple-700 text-white border-purple-700"
                : "bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6 mb-8">
      
             <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <h4 className="font-semibold text-gray-900">Total Abertos</h4>
          </div>
          <p className="text-3xl font-bold text-gray-900">15</p>
        </div>

        <div className="bg-white border border-gray-300 rounded-2xl shadow-md 
p-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <h4 className="font-semibold text-gray-900">Quase Vencendo</h4>
          </div>
          <p className="text-3xl font-bold text-gray-900">10</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-4 text-sm font-semibold text-gray-900 px-4">
  
               <p>Nome dos convênios</p>
        <p>Data de convênios</p>
        <p>Dias restantes</p>
        <p>Status</p>
      </div>

      <div className="space-y-4">
        {filteredConvenios.map((conv, i) => (
          <div
            key={i}
            className="bg-white border border-gray-300 rounded-2xl shadow-sm px-6 py-4 
grid grid-cols-4 items-center hover:shadow-md transition"
          >
            <p className="text-gray-900 font-medium">{conv.nome}</p>
            <p className="text-gray-800">{conv.data}</p>
            <p
              className={`font-semibold ${
                conv.cor === "green"
              
                    ? "text-green-600"
                  : conv.cor === "orange"
                  ?
"text-orange-600"
                  : "text-red-600"
              }`}
            >
              {conv.dias}
            </p>
            <span
              className={`px-3 py-1 rounded-full 
text-sm font-medium text-center ${
                conv.cor === "green"
                  ?
"bg-green-100 text-green-700"
                  : conv.cor === "orange"
                  ?
"bg-orange-100 text-orange-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {conv.status}
            </span>
          </div>
        ))}
      </div>
   
      </div>
  );
}

/* ============================
   PÁGINA VENCIMENTO
============================ */
function ConveFlowDashboard() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("Últimos 30 dias");

  const periods = ["Últimos 7 dias", "Últimos 15 dias", "Últimos 30 dias", "Últimos 90 dias"];
  const convenios = [
    { nome: "Convênio Secretaria de Saúde", data: "15/11/2025", dias: "17 dias", status: "Quase vencendo", cor: "orange" },
    { nome: "Convênio Prefeitura Municipal", data: "20/12/2025", dias: "52 dias", status: "Em dia", cor: "green" },
    { nome: "Convênio Ministério da Cultura", data: "25/10/2025", dias: "Vencido", status: "Vencido", cor: "red" },
  ];
  return (
    <div className="p-10">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-purple-700">Convênios - Vencimento</h2>
        <button className="flex items-center gap-2 bg-purple-700 text-white px-6 py-2 rounded-full hover:bg-purple-800 transition">
          <Plus size={18} /> Novo
        </button>
      </div>

      <div className="flex items-center justify-start mb-8">
        <div className="relative">
       
               <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 bg-gray-200 border border-gray-300 rounded-lg shadow-sm hover:bg-gray-300 transition"
          >
            <span>{selectedPeriod}</span>
            <span className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}>▼</span>
      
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
                      ?
"bg-purple-700 text-white"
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

      <div className="flex justify-center gap-8 mb-8">
        {[
          { title: "Expirados", color: "bg-red-500", valor: 15 },
          { title: "Quase vencendo", color: "bg-orange-500", valor: 10 },
          { title: "Vence hoje", color: "bg-yellow-500", valor: 5 } // CORREÇÃO DE SINTAXE AQUI
        ]
          .map((item) => (
          <div
            key={item.title}
            className="bg-white border border-gray-300 rounded-2xl shadow-md px-10 py-6 text-center w-64 hover:shadow-lg transition-transform hover:scale-[1.02]"
          >
            <div className="flex justify-center items-center gap-2 mb-2">
           
                   <div className={`w-3 h-3 ${item.color} rounded-full`}></div>
              <h4 className="font-semibold text-gray-800">{item.title}</h4>
            </div>
            <p className="text-3xl font-bold text-gray-900">{item.valor}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-6 mb-4 text-sm font-semibold text-gray-900 px-4">
        <p>Nome dos convênios</p>
  
               <p>Data de convênios</p>
        <p>Dias restantes</p>
        <p>Status</p>
      </div>

      <div className="space-y-4">
        {convenios.map((conv, i) => (
          <div
            key={i}
            className="bg-white border border-gray-300 rounded-2xl shadow-sm px-6 py-4 grid grid-cols-4 items-center hover:shadow-md transition"
      
                 >
            <p className="text-gray-900 font-medium">{conv.nome}</p>
            <p className="text-gray-800">{conv.data}</p>
            <p
              className={`font-semibold ${
                conv.cor === "green"
                  ?
"text-green-600"
                  : conv.cor === "orange"
                  ?
"text-orange-600"
                  : "text-red-600"
              }`}
            >
              {conv.dias}
            </p>
            <span
              className={`px-3 py-1 rounded-full 
text-sm font-medium text-center ${
                conv.cor === "green"
                  ?
"bg-green-100 text-green-700"
                  : conv.cor === "orange"
                  ?
"bg-orange-100 text-orange-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {conv.status}
            </span>
          </div>
        ))}
      </div>
   
      </div>
  );
}

/* ============================
   PÁGINA TOTAL
============================ */
function ConvFlowTotal() {
  const [selectedPeriod, setSelectedPeriod] = useState("Últimos 30 dias");
  const [searchQuery, setSearchQuery] = useState("");

  // Dados de convênios, seguindo o padrão já usado.
  const convenios = [
    { nome: "Convênio Hospital São Lucas", data: "10/11/2025", dias: "12 dias", status: "Em dia", cor: "green" },
    { nome: "Convênio Prefeitura", data: "05/12/2025", dias: "37 dias", status: "Em dia", cor: "green" },
    { nome: "Convênio Universidade", data: "01/11/2025", dias: "3 dias", status: "Quase vencendo", cor: "orange" },
    { nome: "Convênio Secretaria de Saúde", data: "15/11/2025", dias: "17 dias", status: "Quase vencendo", cor: "orange" },
    { nome: "Convênio Ministério da Cultura", data: "25/10/2025", dias: "Vencido", status: "Vencido", cor: "red" },
  ];
  // Filtra os convênios com base na busca
  const filteredConvenios = convenios.filter(conv => 
    conv.nome.toLowerCase().includes(searchQuery.toLowerCase()) || 
    conv.status.toLowerCase().includes(searchQuery.toLowerCase())
  );
  // Cálculo de totais
  const totalConvenios = filteredConvenios.length;
  const totalAtivos = filteredConvenios.filter(conv => conv.status === "Em dia" || conv.status === "Quase vencendo").length;
  const totalExpirados = filteredConvenios.filter(conv => conv.status === "Vencido").length;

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
            className={`px-4 py-2 rounded-md border text-sm font-medium transition ${
              selectedPeriod === label
     
                       ?
"bg-purple-700 text-white border-purple-700"
                : "bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white 
border border-gray-300 rounded-2xl shadow-md p-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-purple-700 rounded-full"></div>
            <h4 className="font-semibold text-gray-900">Total de convênios</h4>
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalConvenios}</p>
        </div>

        <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-6 text-center">
  
                 <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <h4 className="font-semibold text-gray-900">Ativos</h4>
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalAtivos}</p>
        </div>
        
        <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-6 text-center">
   
               <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <h4 className="font-semibold text-gray-900">Expirados</h4>
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalExpirados}</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-4 text-sm font-semibold text-gray-900 px-4">
       
               <p>Nome dos convênios</p>
        <p>Data de convênios</p>
        <p>Dias restantes</p>
        <p>Status</p>
      </div>

      <div className="space-y-4">
        {filteredConvenios.map((conv, i) => (
          <div
            key={i}
            className="bg-white border border-gray-300 rounded-2xl shadow-sm px-6 py-4 grid grid-cols-4 items-center hover:shadow-md transition"
 
                 >
            <p className="text-gray-900 font-medium">{conv.nome}</p>
            <p className="text-gray-800">{conv.data}</p>
            <p
              className={`font-semibold ${
                conv.cor === "green"
                  ?
"text-green-600"
                  : conv.cor === "orange"
                  ?
"text-orange-600"
                  : "text-red-600"
              }`}
            >
              {conv.dias}
            </p>
            <span
              className={`px-3 py-1 rounded-full 
text-sm font-medium text-center ${
                conv.cor === "green"
                  ?
"bg-green-100 text-green-700"
                  : conv.cor === "orange"
                  ?
"bg-orange-100 text-orange-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {conv.status}
            </span>
          </div>
        ))}
      </div>
   
      </div>
  );
}

/* ============================
   PÁGINA QUASE VENCIDO
============================ */
function ConvFlowQuaseVencido() {
  const [selectedPeriod, setSelectedPeriod] = useState("Últimos 30 dias");
  const [searchQuery, setSearchQuery] = useState("");

  // Dados de convênios que estão quase vencendo (filtrados)
  const convenios = [
    { nome: "Convênio Universidade", data: "01/11/2025", dias: "3 dias", status: "Quase vencendo", cor: "orange" },
    { nome: "Convênio Secretaria de Saúde", data: "15/11/2025", dias: "17 dias", status: "Quase vencendo", cor: "orange" },
    { nome: "Convênio Hospital Regional", data: "08/11/2025", dias: "10 dias", status: "Quase vencendo", cor: "orange" },
    { nome: "Convênio Empresarial XYZ", data: "12/11/2025", dias: "14 dias", status: "Quase vencendo", cor: "orange" },
    { nome: 
"Convênio Laboratório ABC", data: "03/11/2025", dias: "5 dias", status: "Quase vencendo", cor: "orange" },
  ];
  // Filtra os convênios com base na busca
  const filteredConvenios = convenios.filter(conv => 
    conv.nome.toLowerCase().includes(searchQuery.toLowerCase()) || 
    conv.status.toLowerCase().includes(searchQuery.toLowerCase())
  );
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
            className={`px-4 py-2 rounded-md border text-sm font-medium transition ${
              selectedPeriod === label
             
                    ? "bg-purple-700 text-white border-purple-700"
                : "bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
      
             <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
            <h4 className="font-semibold text-gray-900">Total Quase Vencendo</h4>
          </div>
          <p className="text-3xl font-bold text-gray-900">{filteredConvenios.length}</p>
        </div>

        <div className="bg-white border border-gray-300 rounded-2xl 
shadow-md p-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <h4 className="font-semibold text-gray-900">Atenção Urgente</h4>
          </div>
          <p className="text-3xl font-bold text-gray-900">{filteredConvenios.filter(c => parseInt(c.dias.replace(' dias', '')) <= 7).length}</p>
        </div>
        
       
             <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-6 text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <h4 className="font-semibold text-gray-900">Monitorar</h4>
          </div>
          <p className="text-3xl font-bold text-gray-900">{filteredConvenios.filter(c => parseInt(c.dias.replace(' dias', '')) > 7).length}</p>
        </div>
      </div>

    
             <div className="grid grid-cols-4 gap-6 mb-4 text-sm font-semibold text-gray-900 px-4">
        <p>Nome dos convênios</p>
        <p>Data de convênios</p>
        <p>Dias restantes</p>
        <p>Status</p>
      </div>

      <div className="space-y-4">
        {filteredConvenios.map((conv, i) => (
          <div
            key={i}
       
                  className="bg-white border-2 border-orange-200 rounded-2xl shadow-sm px-6 py-4 grid grid-cols-4 items-center hover:shadow-md hover:border-orange-400 transition"
          >
            <p className="text-gray-900 font-medium">{conv.nome}</p>
            <p className="text-gray-800">{conv.data}</p>
            <p className="font-semibold text-orange-600">{conv.dias}</p>
            <span className="px-3 py-1 rounded-full text-sm font-medium text-center bg-orange-100 text-orange-700">
            
                   {conv.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================
   PÁGINA LIXEIRA (CORRIGIDA)
============================ */
function ConvFlowLixeira() {
  const [searchQuery, setSearchQuery] = useState("");

  // Dados de convênios excluídos
  const conveniosExcluidos = [
    { nome: "Vale", dataConhecimento: "01/01/2020", status: "Excluído" },
    { nome: "Itaú", dataConhecimento: "13/08/2023", status: "Excluído" },
    { nome: "CIEE", dataConhecimento: "28/03/2022", status: "Excluído" },
    { nome: "Convênio Antigo A", dataConhecimento: "10/05/2021", status: "Excluído" },
  ];

  // Filtra os convênios com base na busca
  const filteredConvenios = conveniosExcluidos.filter(conv =>
    conv.nome.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const totalExcluidos = filteredConvenios.length;

  return (
    <div className="p-10">
      <div className="mb-8 flex justify-end items-center">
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

      <div className="bg-white border border-gray-300 rounded-2xl shadow-md p-6">
        <h3 className="text-2xl font-bold mb-6 text-red-600">Excluir (Lixeira)</h3>

        {/* Cabeçalho da Tabela */}
        <div className="grid grid-cols-4 gap-6 mb-4 text-sm font-semibold text-gray-700 border-b pb-2 px-4">
          <p className="col-span-2">Nome dos convênios</p>
          <p>Data de conhecimento</p>
          <p className="text-center">Ações</p>
        </div>

        {/* Lista de Convênios Excluídos */}
        <div className="space-y-3">
          {filteredConvenios.length === 0 ? (
             <p className="text-center py-8 text-gray-500">Nenhum convênio encontrado na lixeira.</p>
          ) : (
            filteredConvenios.map((conv, i) => (
              <div
                key={i}
                className="bg-gray-50 border border-red-100 rounded-lg shadow-sm px-6 py-3 grid grid-cols-4 items-center hover:shadow-md transition"
              >
                <p className="text-gray-900 font-medium col-span-2">{conv.nome}</p>
                <p className="text-gray-700">{conv.dataConhecimento}</p>
                
                {/* Botões de Ação */}
                <div className="flex justify-center gap-3">
                  <button 
                    title="Restaurar"
                    className="text-green-600 hover:text-green-800 transition"
                    onClick={() => console.log('Restaurar:', conv.nome)}
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                  <button 
                    title="Excluir Permanentemente"
                    className="text-red-600 hover:text-red-800 transition"
                    onClick={() => console.log('Excluir Permanente:', conv.nome)}
                  >
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        
        {/* Total de Excluídos (Rodapé) */}
        <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end">
             <p className="text-sm font-semibold text-gray-700">
                Total de convênios excluídos: <span className="text-red-600">{totalExcluidos}</span>
            </p>
        </div>
      </div>
    </div>
  );
}

/* ============================
   ROTEADOR PRINCIPAL (APLICAÇÃO)
============================ */
// O componente principal da aplicação, responsável pela navegação.
export default function App() {
  const [selectedMenu, setSelectedMenu] = useState("Início");
  const menuItems = [
    { name: "Início", icon: Home },
    { name: "Vencimento", icon: Calendar },
    { name: "Aberto", icon: FolderOpen },
    { name: "Total", icon: FileText },
    { name: "Quase Vencido", icon: AlertTriangle },
    { name: "Lixeira", icon: Trash2 }, // Item de menu Lixeira adicionado
  ];
  const renderPage = () => {
    switch (selectedMenu) {
      case "Vencimento":
        return <ConveFlowDashboard />;
      case "Aberto":
        return <ConvFlowAbertos />;
      case "Total":
        return <ConvFlowTotal />;
      case "Quase Vencido":
        return <ConvFlowQuaseVencido />;
      case "Lixeira": // Novo caso para a Lixeira
        return <ConvFlowLixeira />;
      default:
        return <ConvFlowInicio />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      <aside className="w-64 bg-purple-700 text-white flex flex-col justify-between rounded-r-2xl shadow-lg">
        <div>
          <h2 className="text-center text-2xl font-bold py-6 tracking-wide">CONVEFLOW</h2>
          <nav className="flex flex-col gap-2 px-4">
            {menuItems.map((item) => {
              const Icon = item.icon;
      
              return (
                <button
                  key={item.name}
                  onClick={() => setSelectedMenu(item.name)}
                  className={`flex items-center gap-3 text-left px-4 py-2 rounded-full transition ${
           
                     selectedMenu === item.name
                      ? "bg-white text-purple-700 font-semibold"
                      : "bg-purple-600 hover:bg-purple-800"
                  }`}
                >
      
                    <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
        <div className="text-center text-xs p-4">
          <p>ESCRITÓRIO DE CARREIRAS UNDB</p>
          <p className="font-bold text-lg">TEIA</p>
        </div>
      </aside>

      {/* A prop className 'flex-1 overflow-y-auto' garante que a área de conteúdo seja rolável */}
      <main className="flex-1 overflow-y-auto">{renderPage()}</main>
    
      {/* O ChatWidget não está definido neste arquivo, mas você pode adicioná-lo aqui se tiver sua definição. */}
    </div>
  );
}