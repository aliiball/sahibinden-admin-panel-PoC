import { z } from 'zod';

export const emailSchema = z.string().email('forms.validation.email');
export const requiredString = (key = 'forms.validation.required') => z.string().trim().min(1, key);
export const minLengthString = (n: number, key = 'forms.validation.minLength') =>
  z.string().trim().min(n, key);
export const positiveNumber = (key = 'forms.validation.positive') =>
  z.number({ invalid_type_error: key }).positive(key);
