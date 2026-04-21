export type SettingCategory = 'general' | 'email' | 'storage' | 'sms' | 'payment_gateway';

export interface SettingBase {
  key: string;
  value: string;
  category: SettingCategory;
  description_tr?: string | null;
  description_en?: string | null;
  is_secret: boolean;
}

export interface SettingCreate extends SettingBase {}

export interface SettingUpdate {
  value?: string;
  description_tr?: string | null;
  description_en?: string | null;
}

export interface SettingResponse extends SettingBase {
  id: string;
  created_at: string;
  updated_at: string;
}
