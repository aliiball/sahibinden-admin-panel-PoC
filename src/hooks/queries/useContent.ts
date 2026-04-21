import { queryKeys } from '@/constants/queryKeys';
import { bannersService, blogService, faqsService } from '@/services/ContentService';
import type { ListParams } from '@/types/common';
import { useQuery } from '@tanstack/react-query';

export const useBanners = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.content.banners.list(params),
    queryFn: () => bannersService.list(params),
    staleTime: 60_000,
  });

export const useBanner = (id: string | undefined) =>
  useQuery({
    queryKey: queryKeys.content.banners.detail(id ?? ''),
    queryFn: () => bannersService.getById(id as string),
    enabled: !!id,
  });

export const useFaqs = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.content.faqs.list(params),
    queryFn: () => faqsService.list(params),
    staleTime: 60_000,
  });

export const useFaq = (id: string | undefined) =>
  useQuery({
    queryKey: queryKeys.content.faqs.detail(id ?? ''),
    queryFn: () => faqsService.getById(id as string),
    enabled: !!id,
  });

export const useBlogPosts = (params?: ListParams) =>
  useQuery({
    queryKey: queryKeys.content.blog.list(params),
    queryFn: () => blogService.list(params),
    staleTime: 60_000,
  });

export const useBlogPost = (id: string | undefined) =>
  useQuery({
    queryKey: queryKeys.content.blog.detail(id ?? ''),
    queryFn: () => blogService.getById(id as string),
    enabled: !!id,
  });
