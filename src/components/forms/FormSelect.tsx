import { MenuItem, TextField, type TextFieldProps } from '@mui/material';
import { type Control, Controller, type FieldPath, type FieldValues } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

interface Option {
  value: string;
  label: string;
}

interface Props<T extends FieldValues>
  extends Omit<TextFieldProps, 'name' | 'defaultValue' | 'select'> {
  name: FieldPath<T>;
  control: Control<T>;
  label: string;
  options: readonly Option[];
}

export const FormSelect = <T extends FieldValues>({
  name,
  control,
  label,
  options,
  ...rest
}: Props<T>) => {
  const { t } = useTranslation('forms');
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const err = fieldState.error;
        const helper = err?.message ? t(err.message) : rest.helperText;
        return (
          <TextField
            {...field}
            {...rest}
            value={field.value ?? ''}
            select
            label={label}
            error={!!err}
            helperText={helper}
            fullWidth
          >
            {options.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </TextField>
        );
      }}
    />
  );
};
