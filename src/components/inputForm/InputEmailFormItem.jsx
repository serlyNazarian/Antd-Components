import { Input } from 'antd';
import { useMemo } from 'react';
import FormItem from '../form/FormItem';
import { useTranslation } from 'react-i18next';
import { UtilString } from '../../utils/UtilString';

const InputEmailFormItem = ({
  label,
  suffix,
  readOnly,
  placeholder,
  hidden = false,
  required = true,
  bordered = true,
  allowClear = true,
  classNameInput = UtilString.EMPTY_STRING,
  ...otherProps
}) => {
  const { t } = useTranslation();

  const rules = useMemo(() => {
    return [
      {
        required: required && !hidden,
        message: `${t('WORD_PLEASE_INPUT_YOUR')} ${label || placeholder}`,
      },
      {
        type: 'email',
        message: `${placeholder || label} ${t('WORD_NOT_VALID_EMAIL')}`,
      },
    ];
  }, [hidden, label, placeholder, required, t]);

  return (
    <FormItem
      {...otherProps}
      label={label}
      rules={rules}
      hidden={hidden}
      required={required}
      placeholder={placeholder}
    >
      <Input
        suffix={suffix}
        autoComplete="nope"
        readOnly={readOnly}
        allowClear={allowClear}
        className={classNameInput}
        placeholder={placeholder || label || ''}
        variant={!bordered ? 'borderless' : 'outlined'}
      />
    </FormItem>
  );
};

export default InputEmailFormItem;
