import { X } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface FilterChip {
  id: string;
  label: string;
  onRemove: () => void;
}

interface FilterChipsProps {
  chips: FilterChip[];
  onClearAll: () => void;
}

export function FilterChips({ chips, onClearAll }: FilterChipsProps) {
  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 py-3">
      <span className="text-sm text-gray-600">Active filters:</span>
      {chips.map((chip) => (
        <Badge 
          key={chip.id} 
          variant="secondary"
          className="gap-1 pl-3 pr-2 py-1"
        >
          <span>{chip.label}</span>
          <button
            onClick={chip.onRemove}
            className="hover:bg-gray-300 rounded-full p-0.5 transition-colors"
            aria-label={`Remove ${chip.label} filter`}
          >
            <X className="size-3" />
          </button>
        </Badge>
      ))}
      {chips.length > 1 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-red-600 hover:text-red-700 h-auto py-1"
        >
          Clear all
        </Button>
      )}
    </div>
  );
}
