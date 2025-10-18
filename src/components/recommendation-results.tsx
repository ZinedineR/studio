'use client';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Skeleton } from './ui/skeleton';
import { BookText } from 'lucide-react';

type RecommendationResultsProps = {
  title: string;
  state: { recommendations: string[] } | null;
  isLoading: boolean;
};

export function RecommendationResults({ title, state, isLoading }: RecommendationResultsProps) {
    if (!state && !isLoading) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center space-x-3">
                    <Skeleton className="h-5 w-5 rounded-full" />
                    <Skeleton className="h-4 w-4/5" />
                </div>
            ))}
          </div>
        ) : state && state.recommendations && state.recommendations.length > 0 ? (
          <ul className="space-y-2">
            {state.recommendations.map((rec, index) => (
              <li key={index} className="flex items-center text-sm">
                <BookText className="mr-3 h-4 w-4 flex-shrink-0 text-primary" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">No specific recommendations found. Try adjusting your query.</p>
        )}
      </CardContent>
    </Card>
  );
}
