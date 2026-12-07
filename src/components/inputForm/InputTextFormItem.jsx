import { Input } from 'antd';
import { useMemo } from 'react';
import FormItem from '../form/FormItem';
import { useTranslation } from 'react-i18next';
import { UtilString } from '../../utils/UtilString';

const InputTextFormItem = ({
  name,
  label,
  style,
  onChange,
  placeholder,
  errorMessage,
  onPressEnter,
  hidden = false,
  required = false,
  allowClear = !required,
  className = UtilString.EMPTY_STRING,
  classNameInput = UtilString.EMPTY_STRING,
  onKeyDown,
  ...otherProps
}) => {
  const { t } = useTranslation();

  const errMessage = errorMessage
    ? errorMessage
    : `${t('WORD_PLEASE_ENTER')} ${placeholder || label}!`;

  const rules = useMemo(() => {
    return [
      {
        required: required && !hidden,
        message: errMessage,
      },
    ];
  }, [errMessage, hidden, required]);

  return (
    <FormItem
      name={name}
      label={label}
      style={style}
      rules={rules}
      hidden={hidden}
      className={className}
    >
      <Input
        {...otherProps}
        style={style}
        readOnly={false}
        autoFocus={false}
        autoComplete="nope"
        allowClear={allowClear}
        className={classNameInput}
        placeholder={placeholder || label || ''}
        onChange={(e) => {
          onChange && onChange(e.target.value);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.key === 'Enter') {
            onPressEnter && onPressEnter(e.target.value);
          }
        }}
      />
    </FormItem>
  );
};

export default InputTextFormItem;
