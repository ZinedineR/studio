'use client';

import type { BookWithImage } from '@/lib/types';
import { BookCard } from './book-card';
import React from 'react';
import { BookDetailDialog } from './book-detail-dialog';

export function BookCatalog({ books }: { books: BookWithImage[] }) {
  return (
    <div>
      <h2 className="font-headline text-3xl font-bold tracking-tight mb-6">Our Collection</h2>
      {books.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map((book) => (
            <BookDetailDialog key={book.id} book={book}>
              <BookCard book={book} />
            </BookDetailDialog>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No books match your current filters.</p>
        </div>
      )}
    </div>
  );
}
