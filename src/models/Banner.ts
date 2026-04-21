export interface BannerBase {
  title_tr: string;
  title_en: string;
  image_url: string;
  link_url?: string | null;
  start_date: string;
  end_date: string;
  is_active: boolean;
  sort_order: number;
}

export interface BannerCreate extends BannerBase {}

export interface BannerUpdate extends Partial<BannerBase> {}

export interface BannerResponse extends BannerBase {
  id: string;
  created_at: string;
  updated_at: string;
}
