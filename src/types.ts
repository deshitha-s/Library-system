export interface Book {
  id?: number;
  title: string;
  author: string;
  publicationYear: number;
  genre: string;
  copiesAvailable: number;
  shelfLocation?: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}