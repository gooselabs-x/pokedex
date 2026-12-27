'use client';

import { Select, SelectOption } from '@/components/ui/select';
import { getGenerationOptions } from '@/lib/constants/generations';

const ALL = 'all';

interface GenerationSelectProps {
  value: number | null;
  onChange: (value: number | null) => void;
}

export function GenerationSelect({ value, onChange }: GenerationSelectProps) {
  return (
    <Select
      aria-label="Generation"
      value={value === null ? ALL : String(value)}
      onValueChange={(next) => onChange(next === ALL ? null : Number(next))}
      wrapperClassName="flex-1"
      className="md:text-sm"
    >
      {getGenerationOptions().map((option) => (
        <SelectOption key={option.value} value={option.value}>
          {option.label}
        </SelectOption>
      ))}
    </Select>
  );
}
