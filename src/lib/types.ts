export type Book = {
  id: string;
  title: string;
  author: string;
  genre: string;
  synopsis: string;
  price: number;
  coverImageId: string;
  niches: string[];
};

export type BookWithImage = Book & {
  imageUrl: string;
  imageHint: string;
};

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};
