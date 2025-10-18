import { Castle, Rocket, Search, Shield, Sun, Book, type LucideProps } from 'lucide-react';
import React from 'react';

export const GenreIcon = ({ genre, ...props }: { genre: string } & LucideProps) => {
  if (typeof genre !== 'string') {
    return <Book {...props} />;
  }
  
  const normalizedGenre = genre.toLowerCase();
  
  if (normalizedGenre.includes('fantasy')) return <Castle {...props} />;
  if (normalizedGenre.includes('sci-fi') || normalizedGenre.includes('science fiction')) return <Rocket {...props} />;
  if (normalizedGenre.includes('mystery') || normalizedGenre.includes('detective')) return <Search {...props} />;
  if (normalizedGenre.includes('rebellion')) return <Shield {...props} />;
  if (normalizedGenre.includes('utopia')) return <Sun {...props} />;

  return <Book {...props} />;
}
