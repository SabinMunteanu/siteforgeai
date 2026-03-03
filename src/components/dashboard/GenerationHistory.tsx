'use client';

import { formatDateTime, truncate } from '@/lib/utils';

interface Generation {
  id: string;
  prompt: string;
  created_at: string;
}

interface GenerationHistoryProps {
  generations: Generation[];
  onSelect: (id: string) => void;
  selectedId: string | null;
}

export default function GenerationHistory({ generations, onSelect, selectedId }: GenerationHistoryProps) {
  if (generations.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900">History</h3>
        <p className="mt-4 text-sm text-gray-500 text-center py-8">
          No generations yet. Create your first website above!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900">History</h3>
      <p className="mt-1 text-sm text-gray-500">Your recent generations</p>

      <div className="mt-4 space-y-2 max-h-[300px] overflow-y-auto">
        {generations.map((generation) => (
          <button
            key={generation.id}
            onClick={() => onSelect(generation.id)}
            className={`w-full text-left p-3 rounded-lg border transition-all ${
              selectedId === generation.id
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <p className={`text-sm font-medium ${
              selectedId === generation.id ? 'text-primary-900' : 'text-gray-900'
            }`}>
              {truncate(generation.prompt, 50)}
            </p>
            <p className={`mt-1 text-xs ${
              selectedId === generation.id ? 'text-primary-600' : 'text-gray-500'
            }`}>
              {formatDateTime(generation.created_at)}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
