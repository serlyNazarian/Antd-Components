import { Input } from 'antd';
import { useMemo } from 'react';
import FormItem from '../form/FormItem';
import { useTranslation } from 'react-i18next';
import { UtilString } from '../../utils/UtilString';

const InputEmailFormItem = ({
  label,
  suffix,
  readOnly,
  rules = [],
  placeholder,
  hidden = false,
  required = true,
  bordered = true,
  requiredMessage,
  allowClear = true,
  invalidEmailMessage,
  autoComplete = 'nope',
  classNameInput = UtilString.EMPTY_STRING,
  ...otherProps
}) => {
  const { t } = useTranslation();

  const labelText = typeof label === 'string' ? label : undefined;
  const fieldLabel = labelText || placeholder || 'email address';

  const fieldRules = useMemo(() => {
    return [
      {
        required: required && !hidden,
        message:
          requiredMessage ??
          `${t('WORD_PLEASE_INPUT_YOUR', { defaultValue: 'Please enter your' })} ${fieldLabel}.`,
      },
      {
        type: 'email',
        message:
          invalidEmailMessage ??
          `${placeholder || fieldLabel} ${t('WORD_NOT_VALID_EMAIL', { defaultValue: 'is not a valid email address' })}.`,
      },
      ...rules,
    ];
  }, [
    t,
    rules,
    hidden,
    required,
    fieldLabel,
    placeholder,
    requiredMessage,
    invalidEmailMessage,
  ]);

  return (
    <FormItem
      {...otherProps}
      label={label}
      hidden={hidden}
      rules={fieldRules}
      required={required}
      placeholder={placeholder}
    >
      <Input
        suffix={suffix}
        readOnly={readOnly}
        allowClear={allowClear}
        className={classNameInput}
        autoComplete={autoComplete}
        placeholder={placeholder || labelText || ''}
        variant={!bordered ? 'borderless' : 'outlined'}
      />
    </FormItem>
  );
};

export default InputEmailFormItem;
