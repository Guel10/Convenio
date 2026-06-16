export interface Convenio {
  nome: string;
  data: string;
  dias: string;
  status: string;
  cor: string;
}

interface ConvenioListProps {
  filteredConvenios: Convenio[];
}

const statusColorMap: Record<string, string> = {
  green: 'bg-green-100 text-green-700',
  orange: 'bg-orange-100 text-orange-700',
  red: 'bg-red-100 text-red-700',
};

export default function ConvenioList({ filteredConvenios }: ConvenioListProps) {
  if (filteredConvenios.length === 0) {
    return (
      <p className="text-center text-gray-500 py-10 italic">
        Nenhum convênio encontrado.
      </p>
    );
  }

  return (
    <div className="divide-y divide-gray-100">
      <div className="grid grid-cols-4 gap-6 px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
        <span>Nome</span>
        <span>Vencimento</span>
        <span>Dias</span>
        <span>Status</span>
      </div>
      {filteredConvenios.map((conv, i) => (
        <div key={i} className="grid grid-cols-4 gap-6 items-center px-6 py-4 hover:bg-gray-50 transition">
          <p className="font-medium text-gray-800 truncate">{conv.nome}</p>
          <p className="text-gray-600 text-sm">{conv.data}</p>
          <p className="text-gray-600 text-sm">{conv.dias}</p>
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full w-fit ${
              statusColorMap[conv.cor] ?? 'bg-gray-100 text-gray-700'
            }`}
          >
            {conv.status}
          </span>
        </div>
      ))}
    </div>
  );
}
