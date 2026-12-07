import { useMemo } from 'react';
import { Input } from 'antd';
import FormItem from '../form/FormItem';
import { useTranslation } from 'react-i18next';
import { UtilString } from '../../utils/UtilString';

const { TextArea } = Input;

const InputTextAreaFormItem = ({
  name,
  label,
  rows = 4,
  placeholder,
  hidden = false,
  autoSize = true,
  bordered = true,
  required = false,
  allowClear = true,
  className = UtilString.EMPTY_STRING,
  classNameInput = UtilString.EMPTY_STRING,
  ...otherProps
}) => {
  const { t } = useTranslation();

  const rules = useMemo(() => {
    return [
      {
        required: required && !hidden,
        message: `${t('WORD_PLEASE_INPUT_YOUR_USERNAME')}`,
      },
    ];
  }, [hidden, required, t]);

  return (
    <FormItem
      name={name}
      label={label}
      rules={rules}
      hidden={hidden}
      className={className}
    >
      <TextArea
        autoComplete="nope"
        variant={bordered ? 'outlined' : 'borderless'}
        {...otherProps}
        rows={rows}
        autoSize={autoSize}
        allowClear={allowClear}
        className={classNameInput}
        placeholder={placeholder || label || ''}
      />
    </FormItem>
  );
};

export default InputTextAreaFormItem;
