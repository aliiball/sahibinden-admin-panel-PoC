import { FormControlLabel, Switch } from '@mui/material';
import { type Control, Controller, type FieldPath, type FieldValues } from 'react-hook-form';

interface Props<T extends FieldValues> {
  name: FieldPath<T>;
  control: Control<T>;
  label: string;
}

export const FormSwitch = <T extends FieldValues>({ name, control, label }: Props<T>) => (
  <Controller
    name={name}
    control={control}
    render={({ field }) => (
      <FormControlLabel
        control={
          <Switch checked={!!field.value} onChange={(e) => field.onChange(e.target.checked)} />
        }
        label={label}
      />
    )}
  />
);
