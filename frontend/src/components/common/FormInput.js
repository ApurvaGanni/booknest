import { TextField } from '@mui/material';

const FormInput = ({
  name,
  label,
  type = 'text',
  value,
  onChange,
  error = null,
  helperText = '',
  required = false,
  fullWidth = true,
  margin = 'normal',
  ...rest
}) => {
  return (
    <TextField
      variant="outlined"
      margin={margin}
      required={required}
      fullWidth={fullWidth}
      id={name}
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      error={!!error}
      helperText={error || helperText}
      {...rest}
    />
  );
};

export default FormInput;
