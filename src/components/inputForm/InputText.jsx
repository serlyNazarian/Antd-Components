import { Input } from 'antd';
import { UtilString } from '../../utils/UtilString';

const InputText = ({
  label,
  value,
  style,
  prefix,
  suffix,
  onClear,
  onChange,
  placeholder,
  onPressEnter,
  readOnly = false,
  allowClear = true,
  className = UtilString.EMPTY_STRING,
}) => {
  return (
    <Input
      className={`my_input ${className}`}
      style={style}
      value={value}
      readOnly={readOnly}
      placeholder={placeholder || label}
      label={label}
      autoComplete={'nope'}
      allowClear={allowClear}
      prefix={prefix}
      suffix={suffix}
      onChange={(e) => {
        onChange && onChange(e.target.value);
        if (!e.target.value) onClear && onClear();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          onPressEnter && onPressEnter(e.target.value);
        }
      }}
    />
  );
};

export default InputText;
