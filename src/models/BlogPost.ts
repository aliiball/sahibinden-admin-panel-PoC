import type { BlogPostStatus } from '@/models/enums';

export interface BlogPostBase {
  title_tr: string;
  title_en: string;
  slug: string;
  excerpt_tr: string;
  excerpt_en: string;
  body_tr: string;
  body_en: string;
  cover_image_url?: string | null;
  tags: string[];
  status: BlogPostStatus;
}

export interface BlogPostCreate extends BlogPostBase {}

export interface BlogPostUpdate extends Partial<BlogPostBase> {}

export interface BlogPostResponse extends BlogPostBase {
  id: string;
  author_id: string;
  author_name: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}
