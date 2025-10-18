'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { BookWithImage } from '@/lib/types';
import Image from 'next/image';
import { Badge } from './ui/badge';
import { GenreIcon } from './genre-icon';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';

export function BookDetailDialog({ book }: { book: BookWithImage }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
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
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="mb-4">
          <DialogTitle className="font-headline text-3xl mb-2">{book.title}</DialogTitle>
          <DialogDescription className="text-lg">{book.author}</DialogDescription>
        </DialogHeader>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <div className="relative aspect-[2/3] w-full rounded-md overflow-hidden">
              <Image
                src={book.imageUrl}
                alt={`Cover of ${book.title}`}
                fill
                className="object-cover"
                data-ai-hint={book.imageHint}
              />
            </div>
            <div className="mt-4 flex flex-col gap-3">
                 <div className="flex items-center gap-2">
                    <GenreIcon genre={book.genre} className="w-4 h-4 text-muted-foreground" />
                    <span className="text-md font-medium">{book.genre}</span>
                </div>
                 <p className="text-2xl font-bold text-primary">${book.price.toFixed(2)}</p>
                 <div className="flex flex-wrap gap-2">
                    {book.niches.map(niche => (
                        <Badge key={niche} variant="secondary" className="capitalize">{niche}</Badge>
                    ))}
                </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-headline text-2xl font-semibold mb-2">Synopsis</h3>
            <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/90 whitespace-pre-wrap">
                {book.synopsis}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
