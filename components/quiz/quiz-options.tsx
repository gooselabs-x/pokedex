'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface QuizOptionsProps {
  options: string[];
  selectedAnswer: string | null;
  correctAnswer: string | null;
  isRevealed: boolean;
  onSelect: (answer: string) => void;
  disabled?: boolean;
}

export function QuizOptions({ options, selectedAnswer, correctAnswer, isRevealed, onSelect, disabled }: QuizOptionsProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((option) => {
        const isCorrect = isRevealed && option === correctAnswer;
        const isWrong = isRevealed && option === selectedAnswer && !isCorrect;

        return (
          <Button
            key={option}
            variant={isCorrect ? 'default' : isWrong ? 'destructive' : 'outline'}
            onClick={() => onSelect(option)}
            disabled={disabled || isRevealed}
            className={cn('h-10', (isCorrect || isWrong) && 'disabled:opacity-100', isCorrect && 'bg-success text-background')}
          >
            {option}
          </Button>
        );
      })}
    </div>
  );
}
