import type { Connection as PostAuthor } from './types';

export interface SocialLink {
  platform: 'linkedin' | 'twitter' | 'github' | 'website';
  url: string;
}

export interface Profile {
  name: string;
  avatarUrl: string;
  avatarHint: string;
  bio: string;
  professional: {
    title: string;
    company: string;
    socialLinks: SocialLink[];
  };
  personal: {
    interests: string[];
    socialLinks: SocialLink[];
  };
}

export interface Connection {
  id: string;
  name: string;
  title: string;
  company: string;
  avatarUrl: string;
  avatarHint: string;
  dateMet: string;
  notes?: string;
  tags?: string[];
  socialLinks: SocialLink[];
  bio: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  earned: boolean;
}

export interface Story {
  id: string;
  author: PostAuthor;
  imageUrl: string;
  imageHint: string;
  timestamp: string;
}

export interface Post {
  id: string;
  author: PostAuthor;
  imageUrl: string;
  imageHint: string;
  caption: string;
  likes: number;
  comments: {
    author: string;
    comment: string;
  }[];
  timestamp: string;
}
