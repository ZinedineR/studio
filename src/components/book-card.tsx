import type { BookWithImage } from '@/lib/types';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { GenreIcon } from './genre-icon';

export function BookCard({ book }: { book: BookWithImage }) {
  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer">
      <CardHeader className="p-0">
        <div className="relative aspect-[2/3] w-full">
          <Image
            src={book.imageUrl}
            alt={`Cover of ${book.title}`}
            fill
            className="object-cover"
            data-ai-hint={book.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <CardTitle className="font-headline text-xl mb-1 line-clamp-2">{book.title}</CardTitle>
        <CardDescription>{book.author}</CardDescription>
        <div className="mt-2 flex items-center gap-2">
            <GenreIcon genre={book.genre} className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{book.genre}</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-lg font-bold text-primary">${book.price.toFixed(2)}</p>
        <div className="flex flex-wrap gap-1 justify-end">
          {book.niches.slice(0, 2).map(niche => (
            <Badge key={niche} variant="secondary" className="capitalize">{niche}</Badge>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
