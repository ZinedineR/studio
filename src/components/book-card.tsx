'use client';

import type { BookWithImage } from '@/lib/types';
import { BookDetailDialog } from './book-detail-dialog';

export function BookCard({ book }: { book: BookWithImage }) {
  return (
    <BookDetailDialog book={book} />
  );
}
