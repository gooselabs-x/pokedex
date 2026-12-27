'use client';

import { useCallback, useEffect, useRef } from 'react';
import { ChevronUp, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { useRandomPokemon } from '@/hooks/use-random-pokemon';
import { formatPokemonName } from '@/lib/api/pokeapi';
import { cn } from '@/lib/utils';
import { useQuizStore } from '@/stores/quiz-store';
import { GenerationSelect } from './generation-select';
import { PokemonSilhouette } from './pokemon-silhouette';
import { QuizOptions } from './quiz-options';
import { QuizResult } from './quiz-result';

const RETRY_DELAY = 2000;

export function QuizGame() {
  const {
    currentPokemon,
    options,
    isRevealed,
    selectedAnswer,
    isCorrect,
    isLoading,
    score,
    streak,
    generation,
    startNewRound,
    selectAnswer,
    setLoading,
  } = useQuizStore();

  const { loadRandomPokemon } = useRandomPokemon();
  const lastRequest = useRef(0);

  const loadNewRound = useCallback(async () => {
    const request = ++lastRequest.current;
    // Another generation may be chosen while the round of the last one is on its way
    const isOutdated = () => request !== lastRequest.current;

    setLoading(true);
    try {
      const { pokemon, options } = await loadRandomPokemon(generation);
      if (!isOutdated()) startNewRound(pokemon, options);
    } catch (error) {
      console.error('Failed to load pokemon:', error);
      // The effect below asks again as soon as the loading is over
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY));
      if (!isOutdated()) setLoading(false);
    }
  }, [generation, loadRandomPokemon, setLoading, startNewRound]);

  useEffect(() => {
    if (!currentPokemon && !isLoading) {
      loadNewRound();
    }
  }, [currentPokemon, isLoading, loadNewRound]);

  // The pressed button goes away with every step, so the focus moves on: from an answer to "Next", from "Next" to the new answers
  const answers = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const focusAfter = useRef<'answer' | 'next' | null>(null);

  useEffect(() => {
    const target =
      focusAfter.current === 'answer' && isRevealed
        ? next.current
        : focusAfter.current === 'next' && !isRevealed && !isLoading
          ? answers.current
          : null;
    if (!target) return;
    target.focus({ preventScroll: true });
    focusAfter.current = null;
  }, [isRevealed, isLoading]);

  return (
    <div className="mx-auto h-dvh max-w-lg pt-20 pb-16 md:h-auto md:max-w-2xl md:space-y-4 md:pt-24">
      <Card className="py-0 max-md:hidden">
        <CardContent className="space-y-4 p-4">
          <Statistics />
          <GameSettings />
        </CardContent>
      </Card>

      <Card className="h-full py-0 md:h-auto">
        <CardContent className="grid h-full grid-rows-[1fr_auto_auto] gap-3 p-4 md:block md:h-auto md:space-y-4 md:p-6">
          <h1 className="text-center text-2xl font-bold max-md:sr-only">Who&apos;s that Pokémon?</h1>

          {/* On a phone the picture takes what the rest leaves */}
          <div className="flex min-h-0 items-center justify-center">
            <div
              key={currentPokemon?.id ?? 'loading'}
              className="aspect-square h-full max-h-60 transition-[opacity,scale] duration-300 motion-reduce:transition-none md:size-72 md:max-h-none starting:scale-90 starting:opacity-0"
            >
              <PokemonSilhouette pokemon={currentPokemon} isRevealed={isRevealed} />
            </div>
          </div>

          <div role="status" className="flex min-h-[4.25rem] items-center">
            {isRevealed && currentPokemon && isCorrect !== null && (
              <QuizResult pokemon={currentPokemon} isCorrect={isCorrect} />
            )}
          </div>

          <div className="space-y-3">
            <div
              key={options.join(',')}
              ref={answers}
              role="group"
              aria-label="Answers"
              tabIndex={-1}
              className="min-h-22 outline-none transition-[opacity,translate] duration-300 motion-reduce:transition-none starting:translate-y-2 starting:opacity-0"
            >
              <QuizOptions
                options={options}
                selectedAnswer={selectedAnswer}
                correctAnswer={currentPokemon && formatPokemonName(currentPokemon.name)}
                isRevealed={isRevealed}
                onSelect={(answer) => {
                  focusAfter.current = 'answer';
                  selectAnswer(answer);
                }}
                disabled={isLoading || options.length === 0}
              />
            </div>

            <Button
              ref={next}
              onClick={() => {
                focusAfter.current = 'next';
                void loadNewRound();
              }}
              className={cn('h-11 w-full transition-[opacity,background-color]', !isRevealed && 'invisible opacity-0')}
            >
              Next Pokemon
            </Button>
          </div>
        </CardContent>
      </Card>

      <Drawer>
        <DrawerTrigger asChild>
          <Button
            variant="secondary"
            size="sm"
            className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full shadow-lg md:hidden"
          >
            <Settings />
            Score: {score}
            <span className="text-muted-foreground">|</span>
            Streak: {streak}
            <ChevronUp />
          </Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Score and settings</DrawerTitle>
          </DrawerHeader>
          <div className="space-y-6 p-4 pb-8">
            <Statistics rounds />
            <GameSettings />
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

function Statistics({ rounds = false }: { rounds?: boolean }) {
  const { score, streak, bestStreak, totalRounds, correctAnswers } = useQuizStore();
  const accuracy = totalRounds > 0 ? Math.round((correctAnswers / totalRounds) * 100) : 0;
  const numbers = { Score: score, Streak: streak, Best: bestStreak, Accuracy: `${accuracy}%` };

  return (
    <>
      <dl className="grid grid-cols-4 gap-4 text-center">
        {Object.entries(numbers).map(([name, value]) => (
          <div key={name} className="flex flex-col-reverse">
            <dt className="text-xs text-muted-foreground">{name}</dt>
            <dd className="text-2xl font-bold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      {rounds && totalRounds > 0 && (
        <p className="text-center text-sm text-muted-foreground">
          {correctAnswers} correct out of {totalRounds} rounds
        </p>
      )}
    </>
  );
}

function GameSettings() {
  const { generation, setGeneration, setLoading, nextRound, resetGame } = useQuizStore();

  return (
    <div className="flex items-center gap-3">
      <GenerationSelect
        value={generation}
        onChange={(next) => {
          setGeneration(next);
          nextRound();
          setLoading(false);
        }}
      />
      <Button variant="outline" onClick={resetGame} className="flex-1">
        Reset Game
      </Button>
    </div>
  );
}
