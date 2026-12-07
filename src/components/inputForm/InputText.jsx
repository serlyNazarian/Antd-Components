import { Input } from 'antd';

const InputText = ({
  label,
  onClear,
  onChange,
  placeholder,
  onPressEnter,
  onKeyDown,
  allowClear = true,
  ...otherProps
}) => {
  return (
    <Input
      readOnly={false}
      {...otherProps}
      label={label}
      autoComplete="nope"
      allowClear={allowClear}
      placeholder={placeholder || label}
      onChange={(e) => {
        onChange && onChange(e.target.value);
        if (!e.target.value) onClear && onClear();
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key === 'Enter') {
          onPressEnter && onPressEnter(e.target.value);
        }
      }}
    />
  );
};

export default InputText;
