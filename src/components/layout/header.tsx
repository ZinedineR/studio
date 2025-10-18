import { BookHeart } from 'lucide-react';
import React from 'react';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 items-center">
        <BookHeart className="h-6 w-6 mr-2 text-primary" />
        <h1 className="text-2xl font-headline font-bold text-foreground">Reader's Oasis</h1>
      </div>
    </header>
  );
}
