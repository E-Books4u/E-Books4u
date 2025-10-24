export interface Review {
  id: number;
  bookId: number;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  text: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  coverImage: string;
  gallery?: string[];
  description: string;
  shortDescription: string;
  category: string;
  pages: number;
  format: string;
  publishedDate: string;
  amazonLink?: string;
  includesAudiobook?: boolean;
}

export interface BlogPost {
  id: number;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  category: string;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  text: string;
}

export interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
}