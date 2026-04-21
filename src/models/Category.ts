export interface CategoryBase {
  name_tr: string;
  name_en: string;
  slug: string;
  icon?: string | null;
  sort_order: number;
  is_active: boolean;
}

export interface CategoryCreate extends CategoryBase {}

export interface CategoryUpdate extends Partial<CategoryBase> {}

export interface CategoryResponse extends CategoryBase {
  id: string;
  listing_count: number;
  created_at: string;
  updated_at: string;
}
