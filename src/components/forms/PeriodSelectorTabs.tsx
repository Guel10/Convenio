'use client';

interface PeriodSelectorTabsProps {
  selectedPeriod: string;
  setSelectedPeriod: (p: string) => void;
  periods: string[];
}

export default function PeriodSelectorTabs({ selectedPeriod, setSelectedPeriod, periods }: PeriodSelectorTabsProps) {
  return (
    <div className="flex gap-2 mb-8 flex-wrap">
      {periods.map((p) => (
        <button
          key={p}
          onClick={() => setSelectedPeriod(p)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
            selectedPeriod === p
              ? "bg-purple-700 text-white shadow"
              : "bg-white border border-gray-300 text-gray-600 hover:border-purple-400"
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
