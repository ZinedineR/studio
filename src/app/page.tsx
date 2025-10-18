import { HomePage } from '@/components/home-page';
import { books } from '@/lib/books';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { ImagePlaceholder } from '@/lib/types';

export default function Home() {
  const imageMap = new Map<string, ImagePlaceholder>(
    PlaceHolderImages.map(img => [img.id, img])
  );

  const booksWithImages = books.map(book => ({
    ...book,
    imageUrl: imageMap.get(book.coverImageId)?.imageUrl ?? '',
    imageHint: imageMap.get(book.coverImageId)?.imageHint ?? 'book cover',
  }));

  return <HomePage initialBooks={booksWithImages} />;
}
