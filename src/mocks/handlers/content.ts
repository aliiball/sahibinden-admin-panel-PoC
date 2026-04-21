import { BANNERS_FIXTURE, BLOG_FIXTURE, FAQS_FIXTURE } from '@/mocks/fixtures/content';
import { notFound, paginate, randomDelay, readParams } from '@/mocks/utils';
import type { BannerResponse } from '@/models/Banner';
import type { BlogPostResponse } from '@/models/BlogPost';
import type { FAQResponse } from '@/models/FAQ';
import { apiBaseUrl } from '@/utils/env';
import { http, HttpResponse } from 'msw';

let banners: BannerResponse[] = [...BANNERS_FIXTURE];
let faqs: FAQResponse[] = [...FAQS_FIXTURE];
let blog: BlogPostResponse[] = [...BLOG_FIXTURE];

const crud = <T extends { id: string; updated_at: string }>(
  basePath: string,
  ref: { current: T[] },
  builder: (dto: Partial<T>, id: string) => T,
) => [
  http.get(`${apiBaseUrl}${basePath}`, async ({ request }) => {
    await randomDelay();
    const url = new URL(request.url);
    const { page, size } = readParams(url);
    return HttpResponse.json(paginate(ref.current, page, Math.max(size, ref.current.length)));
  }),
  http.get(`${apiBaseUrl}${basePath}/:id`, async ({ params }) => {
    await randomDelay();
    const f = ref.current.find((x) => x.id === params.id);
    return f ? HttpResponse.json(f) : notFound();
  }),
  http.post(`${apiBaseUrl}${basePath}`, async ({ request }) => {
    await randomDelay();
    const dto = (await request.json()) as Partial<T>;
    const id = `${basePath.split('/').pop()}_${Date.now()}`;
    const created = builder(dto, id);
    ref.current = [...ref.current, created];
    return HttpResponse.json(created, { status: 201 });
  }),
  http.patch(`${apiBaseUrl}${basePath}/:id`, async ({ params, request }) => {
    await randomDelay();
    const idx = ref.current.findIndex((x) => x.id === params.id);
    if (idx < 0) return notFound();
    const dto = (await request.json()) as Partial<T>;
    const current = ref.current[idx] as T;
    const updated = { ...current, ...dto, updated_at: new Date().toISOString() } as T;
    ref.current[idx] = updated;
    return HttpResponse.json(updated);
  }),
  http.delete(`${apiBaseUrl}${basePath}/:id`, async ({ params }) => {
    await randomDelay();
    const before = ref.current.length;
    ref.current = ref.current.filter((x) => x.id !== params.id);
    if (ref.current.length === before) return notFound();
    return new HttpResponse(null, { status: 204 });
  }),
];

const bannersRef = {
  get current() {
    return banners;
  },
  set current(v) {
    banners = v;
  },
};
const faqsRef = {
  get current() {
    return faqs;
  },
  set current(v) {
    faqs = v;
  },
};
const blogRef = {
  get current() {
    return blog;
  },
  set current(v) {
    blog = v;
  },
};

export const contentHandlers = [
  ...crud<BannerResponse>('/content/banners', bannersRef, (dto, id) => {
    const now = new Date().toISOString();
    return {
      id,
      title_tr: dto.title_tr ?? '',
      title_en: dto.title_en ?? '',
      image_url: dto.image_url ?? '',
      link_url: dto.link_url ?? null,
      start_date: dto.start_date ?? now,
      end_date: dto.end_date ?? now,
      is_active: dto.is_active ?? true,
      sort_order: dto.sort_order ?? 1,
      created_at: now,
      updated_at: now,
    };
  }),
  ...crud<FAQResponse>('/content/faqs', faqsRef, (dto, id) => {
    const now = new Date().toISOString();
    return {
      id,
      question_tr: dto.question_tr ?? '',
      question_en: dto.question_en ?? '',
      answer_tr: dto.answer_tr ?? '',
      answer_en: dto.answer_en ?? '',
      category: dto.category ?? 'genel',
      sort_order: dto.sort_order ?? 1,
      is_active: dto.is_active ?? true,
      created_at: now,
      updated_at: now,
    };
  }),
  ...crud<BlogPostResponse>('/content/blog', blogRef, (dto, id) => {
    const now = new Date().toISOString();
    return {
      id,
      title_tr: dto.title_tr ?? '',
      title_en: dto.title_en ?? '',
      slug: dto.slug ?? '',
      excerpt_tr: dto.excerpt_tr ?? '',
      excerpt_en: dto.excerpt_en ?? '',
      body_tr: dto.body_tr ?? '',
      body_en: dto.body_en ?? '',
      cover_image_url: dto.cover_image_url ?? null,
      tags: dto.tags ?? [],
      status: dto.status ?? 'draft',
      author_id: 'usr_admin',
      author_name: 'Aperant Yönetici',
      published_at: dto.status === 'published' ? now : null,
      created_at: now,
      updated_at: now,
    };
  }),
  http.post(`${apiBaseUrl}/content/blog/:id/publish`, async ({ params }) => {
    await randomDelay();
    const idx = blog.findIndex((b) => b.id === params.id);
    if (idx < 0) return notFound();
    const current = blog[idx] as BlogPostResponse;
    const updated: BlogPostResponse = {
      ...current,
      status: 'published',
      published_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    blog[idx] = updated;
    return HttpResponse.json(updated);
  }),
];
