export interface FAQBase {
  question_tr: string;
  question_en: string;
  answer_tr: string;
  answer_en: string;
  category: string;
  sort_order: number;
  is_active: boolean;
}

export interface FAQCreate extends FAQBase {}

export interface FAQUpdate extends Partial<FAQBase> {}

export interface FAQResponse extends FAQBase {
  id: string;
  created_at: string;
  updated_at: string;
}
