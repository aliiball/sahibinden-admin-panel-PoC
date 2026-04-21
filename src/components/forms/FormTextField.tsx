import { TextField, type TextFieldProps } from '@mui/material';
import { type Control, Controller, type FieldPath, type FieldValues } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

interface Props<T extends FieldValues> extends Omit<TextFieldProps, 'name' | 'defaultValue'> {
  name: FieldPath<T>;
  control: Control<T>;
  label: string;
  translateErrors?: boolean;
}

export const FormTextField = <T extends FieldValues>({
  name,
  control,
  label,
  translateErrors = true,
  ...rest
}: Props<T>) => {
  const { t } = useTranslation('forms');
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const err = fieldState.error;
        const helper =
          err?.message && translateErrors
            ? t(err.message, {
                n:
                  err.type === 'too_small'
                    ? (err as unknown as { minimum?: number }).minimum
                    : undefined,
              })
            : err?.message;
        return (
          <TextField
            {...field}
            {...rest}
            value={field.value ?? ''}
            label={label}
            error={!!err}
            helperText={helper ?? rest.helperText}
            fullWidth
          />
        );
      }}
    />
  );
};
