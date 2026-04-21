export interface MediaBase {
  url: string;
  type: 'image' | 'video';
  alt?: string | null;
  sort_order?: number;
}

export interface MediaCreate extends MediaBase {
  listing_id?: string;
}

export interface MediaUpdate extends Partial<MediaBase> {}

export interface MediaResponse extends MediaBase {
  id: string;
  listing_id: string;
  created_at: string;
}
