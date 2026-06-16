'use client';

interface PeriodDropdownProps {
  selectedPeriod: string;
  setSelectedPeriod: (p: string) => void;
  periods: string[];
}

export default function PeriodDropdown({ selectedPeriod, setSelectedPeriod, periods }: PeriodDropdownProps) {
  return (
    <select
      value={selectedPeriod}
      onChange={(e) => setSelectedPeriod(e.target.value)}
      className="w-full border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
    >
      {periods.map((p) => (
        <option key={p} value={p}>{p}</option>
      ))}
    </select>
  );
}
