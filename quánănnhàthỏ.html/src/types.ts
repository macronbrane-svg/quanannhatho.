export interface Chapter {
  id: string;
  storyId: string;
  chapterNumber: number;
  title: string;
  content: string;
  wordsCount: number;
  publishedAt: string;
  views: number;
  likes: number;
}

export interface Comment {
  id: string;
  storyId: string;
  chapterId?: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
  sticker?: string;
  rating?: number;
}

export interface Story {
  id: string;
  title: string;
  author: string;
  authorAvatar?: string;
  coverImage?: string;
  coverGradient?: string;
  coverIcon?: string;
  description: string;
  synopsis: string;
  genres: string[];
  tags: string[];
  status: 'ongoing' | 'completed';
  views: number;
  likes: number;
  rating: number;
  ratingCount: number;
  totalWords: number;
  createdAt: string;
  updatedAt: string;
  chapters: Chapter[];
  comments: Comment[];
  isOriginal?: boolean; // User created
}

export interface Bookmark {
  storyId: string;
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  progressPercent: number;
  lastReadAt: string;
}

export interface ReaderSettings {
  fontSize: number; // 14 to 26
  lineHeight: number; // 1.5, 1.8, 2.0, 2.2
  fontFace: 'sans' | 'serif' | 'cute';
  theme: 'light-pastel' | 'milky-white' | 'sepia-warm' | 'soft-purple-dark' | 'night-sky';
  contentWidth: 'compact' | 'standard' | 'wide';
  textAlign: 'left' | 'justify';
}

export type ActiveTab = 'home' | 'explore' | 'rankings' | 'bookshelf' | 'studio';
