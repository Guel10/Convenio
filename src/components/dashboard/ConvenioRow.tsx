interface ConvenioRowData {
  nome: string;
  data: string;
  dias: string;
  status: string;
  cor: string;
}

interface ConvenioRowProps {
  conv: ConvenioRowData;
}

const statusColorMap: Record<string, string> = {
  orange: 'bg-orange-100 text-orange-700',
  red: 'bg-red-100 text-red-700',
  green: 'bg-green-100 text-green-700',
};

export default function ConvenioRow({ conv }: ConvenioRowProps) {
  return (
    <div className="grid grid-cols-4 gap-6 items-center bg-white rounded-xl shadow-sm p-4 border border-gray-100">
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
  );
}
