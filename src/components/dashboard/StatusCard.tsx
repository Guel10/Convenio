interface StatusCardProps {
  title: string;
  count: number;
  dotColor: 'red' | 'green' | 'orange' | 'purple' | 'yellow';
}

const dotColorMap: Record<StatusCardProps['dotColor'], string> = {
  red: 'bg-red-500',
  green: 'bg-green-500',
  orange: 'bg-orange-400',
  purple: 'bg-purple-600',
  yellow: 'bg-yellow-400',
};

export default function StatusCard({ title, count, dotColor }: StatusCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 border border-gray-100 flex items-center gap-4">
      <span className={`w-3 h-3 rounded-full flex-shrink-0 ${dotColorMap[dotColor]}`} />
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{count}</p>
      </div>
    </div>
  );
}
