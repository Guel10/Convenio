// app/api/convenios/route.ts
import { NextRequest, NextResponse } from 'next/server';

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
  dataVencimento: Date;
}

interface ApiResponse {
  success: boolean;
  data?: {
    convenios: Convenio[];
    estatisticas: {
      total: number;
      ativos: number;
      expirados: number;
      emDia: number;
      quaseVencendo: number;
    };
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
  error?: string;
}

/* ============================
   DADOS MOCK
============================ */
const conveniosMock: Convenio[] = [
  { 
    id: 1, 
    nome: "Convênio Hospital São Lucas", 
    data: "10/11/2025", 
    dias: "12 dias", 
    status: "Em dia", 
    cor: "green",
    dataVencimento: new Date("2025-11-10")
  },
  { 
    id: 2, 
    nome: "Convênio Prefeitura", 
    data: "05/12/2025", 
    dias: "37 dias", 
    status: "Em dia", 
    cor: "green",
    dataVencimento: new Date("2025-12-05")
  },
  { 
    id: 3, 
    nome: "Convênio Universidade", 
    data: "01/11/2025", 
    dias: "3 dias", 
    status: "Quase vencendo", 
    cor: "orange",
    dataVencimento: new Date("2025-11-01")
  },
  { 
    id: 4, 
    nome: "Convênio Secretaria de Saúde", 
    data: "15/11/2025", 
    dias: "17 dias", 
    status: "Quase vencendo", 
    cor: "orange",
    dataVencimento: new Date("2025-11-15")
  },
  { 
    id: 5, 
    nome: "Convênio Ministério da Cultura", 
    data: "25/10/2025", 
    dias: "Vencido", 
    status: "Vencido", 
    cor: "red",
    dataVencimento: new Date("2025-10-25")
  },
  { 
    id: 6, 
    nome: "Convênio Empresa XYZ", 
    data: "20/12/2025", 
    dias: "52 dias", 
    status: "Em dia", 
    cor: "green",
    dataVencimento: new Date("2025-12-20")
  },
  { 
    id: 7, 
    nome: "Convênio Clínica Medical", 
    data: "28/10/2025", 
    dias: "Vencido", 
    status: "Vencido", 
    cor: "red",
    dataVencimento: new Date("2025-10-28")
  },
];

/* ============================
   FUNÇÕES AUXILIARES
============================ */

// Calcula dias restantes e atualiza status
function calcularDiasRestantes(dataVencimento: Date): { dias: string; status: Convenio['status']; cor: Convenio['cor'] } {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  
  const vencimento = new Date(dataVencimento);
  vencimento.setHours(0, 0, 0, 0);
  
  const diferencaMs = vencimento.getTime() - hoje.getTime();
  const diferencaDias = Math.ceil(diferencaMs / (1000 * 60 * 60 * 24));
  
  if (diferencaDias < 0) {
    return { dias: "Vencido", status: "Vencido", cor: "red" };
  } else if (diferencaDias <= 15) {
    return { dias: `${diferencaDias} dias`, status: "Quase vencendo", cor: "orange" };
  } else {
    return { dias: `${diferencaDias} dias`, status: "Em dia", cor: "green" };
  }
}

// Filtra convênios por período
function filtrarPorPeriodo(convenios: Convenio[], periodo: string): Convenio[] {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  
  const dataLimite = new Date();
  
  switch(periodo) {
    case "7dias":
      dataLimite.setDate(hoje.getDate() + 7);
      break;
    case "15dias":
      dataLimite.setDate(hoje.getDate() + 15);
      break;
    case "30dias":
      dataLimite.setDate(hoje.getDate() + 30);
      break;
    default:
      return convenios;
  }
  
  return convenios.filter(conv => {
    const vencimento = new Date(conv.dataVencimento);
    return vencimento <= dataLimite;
  });
}

// Calcula estatísticas
function calcularEstatisticas(convenios: Convenio[]) {
  const total = convenios.length;
  const emDia = convenios.filter(c => c.status === "Em dia").length;
  const quaseVencendo = convenios.filter(c => c.status === "Quase vencendo").length;
  const expirados = convenios.filter(c => c.status === "Vencido").length;
  const ativos = emDia + quaseVencendo;
  
  return {
    total,
    ativos,
    expirados,
    emDia,
    quaseVencendo
  };
}

/* ============================
   HANDLER GET
============================ */
export async function GET(request: NextRequest) {
  try {
    // Extrair query parameters
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';
    const status = searchParams.get('status') || '';
    const periodo = searchParams.get('periodo') || '';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    
    // Validar parâmetros
    if (page < 1 || limit < 1) {
      return NextResponse.json(
        { success: false, error: 'Parâmetros de paginação inválidos' } as ApiResponse,
        { status: 400 }
      );
    }
    
    // Atualizar dias restantes e status de todos os convênios
    let conveniosAtualizados = conveniosMock.map(conv => {
      const { dias, status, cor } = calcularDiasRestantes(conv.dataVencimento);
      return { ...conv, dias, status, cor };
    });
    
    // Aplicar filtro de search
    if (search) {
      const searchLower = search.toLowerCase();
      conveniosAtualizados = conveniosAtualizados.filter(conv =>
        conv.nome.toLowerCase().includes(searchLower) ||
        conv.status.toLowerCase().includes(searchLower)
      );
    }
    
    // Aplicar filtro de status
    if (status) {
      conveniosAtualizados = conveniosAtualizados.filter(conv =>
        conv.status === status
      );
    }
    
    // Aplicar filtro de período
    if (periodo) {
      conveniosAtualizados = filtrarPorPeriodo(conveniosAtualizados, periodo);
    }
    
    // Calcular estatísticas
    const estatisticas = calcularEstatisticas(conveniosAtualizados);
    
    // Aplicar paginação
    const totalConvenios = conveniosAtualizados.length;
    const totalPages = Math.ceil(totalConvenios / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const conveniosPaginados = conveniosAtualizados.slice(startIndex, endIndex);
    
    // Retornar resposta
    const response: ApiResponse = {
      success: true,
      data: {
        convenios: conveniosPaginados,
        estatisticas,
        pagination: {
          page,
          limit,
          total: totalConvenios,
          totalPages
        }
      }
    };
    
    return NextResponse.json(response, { status: 200 });
    
  } catch (error) {
    console.error('Erro na API de convênios:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' } as ApiResponse,
      { status: 500 }
    );
  }
}