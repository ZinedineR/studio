'use client';

import type { BookWithImage } from '@/lib/types';
import React, { useMemo, useState, useTransition } from 'react';
import { Header } from '@/components/layout/header';
import { RecommendationForms } from './recommendation-forms';
import { Filters } from './filters';
import { BookCatalog } from './book-catalog';
import { getMoodRecommendations, getPersonalizedRecommendations } from '@/app/actions';
import { RecommendationResults } from './recommendation-results';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from './ui/button';
import { PanelLeft } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { Separator } from './ui/separator';
import type { MoodBasedBookRecommendationsOutput } from '@/ai/flows/mood-based-book-recommendations';
import type { PersonalizedBookRecommendationsOutput } from '@/ai/flows/personalized-book-recommendations';

export function HomePage({ initialBooks }: { initialBooks: BookWithImage[] }) {
  const [moodState, setMoodState] = useState<MoodBasedBookRecommendationsOutput | null>(null);
  const [personalizedState, setPersonalizedState] = useState<PersonalizedBookRecommendationsOutput | null>(null);
  const [isMoodPending, startMoodTransition] = useTransition();
  const [isPersonalizedPending, startPersonalizedTransition] = useTransition();

  const [filters, setFilters] = useState<{ niches: string[]; priceRange: [number, number] }>({
    niches: [],
    priceRange: [0, 50],
  });

  const isMobile = useIsMobile();

  const availableNiches = useMemo(() => {
    const allNiches = initialBooks.flatMap(book => book.niches);
    return [...new Set(allNiches)];
  }, [initialBooks]);

  const filteredBooks = useMemo(() => {
    return initialBooks.filter(book => {
      const priceMatch = book.price >= filters.priceRange[0] && book.price <= filters.priceRange[1];
      const nicheMatch = filters.niches.length === 0 || filters.niches.some(niche => book.niches.includes(niche));
      return priceMatch && nicheMatch;
    });
  }, [initialBooks, filters]);

  const handleMoodSubmit = async (data: FormData) => {
    startMoodTransition(async () => {
      const result = await getMoodRecommendations(data);
      if (result) {
        setMoodState(result);
      }
    });
  };

  const handlePersonalizedSubmit = async (data: FormData) => {
    startPersonalizedTransition(async () => {
      const result = await getPersonalizedRecommendations(data);
      if(result) {
        setPersonalizedState(result);
      }
    });
  };

  const sidebarContent = (
    <aside className="w-full md:w-80 lg:w-96 flex-shrink-0">
      <div className="space-y-8 sticky top-24">
        <RecommendationForms
          onMoodSubmit={handleMoodSubmit}
          onPersonalizedSubmit={handlePersonalizedSubmit}
          isMoodLoading={isMoodPending}
          isPersonalizedLoading={isPersonalizedPending}
        />
        <Separator />
        <Filters
          availableNiches={availableNiches}
          filters={filters}
          onFilterChange={setFilters}
        />
      </div>
    </aside>
  );

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="container mx-auto flex-1 p-4 md:p-6 lg:p-8">
        <div className="flex flex-col md:flex-row md:gap-8">
          {isMobile ? (
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="mb-4 md:hidden">
                  <PanelLeft className="mr-2 h-4 w-4" />
                  Filters & Recommendations
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-4 pt-10 overflow-y-auto">
                {sidebarContent}
              </SheetContent>
            </Sheet>
          ) : (
            sidebarContent
          )}

          <div className="flex-1">
            {(moodState || personalizedState) && (
              <div className="mb-8">
                <h2 className="font-headline text-3xl font-bold tracking-tight mb-4 text-primary">
                  Our Suggestions For You
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                  <RecommendationResults title="Based on Your Mood" state={moodState} isLoading={isMoodPending} />
                  <RecommendationResults title="Personalized For You" state={personalizedState} isLoading={isPersonalizedPending} />
                </div>
              </div>
            )}
            <BookCatalog books={filteredBooks} />
          </div>
        </div>
      </main>
    </div>
  );
}
