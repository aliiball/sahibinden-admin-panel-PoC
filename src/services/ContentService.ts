import { ENDPOINTS } from '@/api/endpoints';
import type { BannerCreate, BannerResponse, BannerUpdate } from '@/models/Banner';
import type { BlogPostCreate, BlogPostResponse, BlogPostUpdate } from '@/models/BlogPost';
import type { FAQCreate, FAQResponse, FAQUpdate } from '@/models/FAQ';
import { BaseService } from '@/services/BaseService';

export class BannersService extends BaseService<BannerResponse, BannerCreate, BannerUpdate> {
  protected readonly endpoint = ENDPOINTS.BANNERS;
}

export class FAQsService extends BaseService<FAQResponse, FAQCreate, FAQUpdate> {
  protected readonly endpoint = ENDPOINTS.FAQS;
}

export class BlogService extends BaseService<BlogPostResponse, BlogPostCreate, BlogPostUpdate> {
  protected readonly endpoint = ENDPOINTS.BLOG;

  public async publish(id: string): Promise<BlogPostResponse> {
    return this.client.post<BlogPostResponse>(`${this.endpoint}/${id}/publish`);
  }
}

export const bannersService = new BannersService();
export const faqsService = new FAQsService();
export const blogService = new BlogService();
