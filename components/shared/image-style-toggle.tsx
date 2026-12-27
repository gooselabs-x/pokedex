'use client';

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useImageStyleStore, type ImageStyle } from '@/stores/image-style-store';

const OPTIONS: { value: ImageStyle; label: string; name: string }[] = [
  { value: 'artwork', label: '2D', name: '2D: show Pokemon as artwork' },
  { value: 'home', label: '3D', name: '3D: show Pokemon as models' },
];

export function ImageStyleToggle() {
  const { style, setStyle } = useImageStyleStore();

  return (
    <ToggleGroup
      type="single"
      aria-label="Picture style"
      value={style}
      onValueChange={(value) => setStyle(value as ImageStyle)}
      className="[--radius:9999px]"
    >
      {OPTIONS.map(({ value, label, name }) => (
        <ToggleGroupItem key={value} value={value} size="sm" aria-label={name} className="text-xs font-semibold">
          {label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
