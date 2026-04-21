import { ENDPOINTS } from '@/api/endpoints';
import type { CategoryCreate, CategoryResponse, CategoryUpdate } from '@/models/Category';
import { BaseService } from '@/services/BaseService';

export class CategoriesService extends BaseService<
  CategoryResponse,
  CategoryCreate,
  CategoryUpdate
> {
  protected readonly endpoint = ENDPOINTS.CATEGORIES;
}

export const categoriesService = new CategoriesService();
