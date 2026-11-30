import { useMemo } from 'react';
import { Form } from 'antd';
import { useTranslation } from 'react-i18next';

const FormItem = ({
  label,
  rules,
  required,
  children,
  placeholder,
  validateTrigger = 'onSubmit',
  ...otherProps
}) => {
  const { t } = useTranslation();

  const defaultRules = useMemo(
    () => [
      { required, message: `${placeholder || label} ${t('WORD_IS_REQUIRED')}` },
    ],
    [label, placeholder, required, t]
  );

  return (
    <Form.Item
      {...otherProps}
      label={label}
      required={required}
      rules={rules ?? defaultRules}
      validateTrigger={validateTrigger}
    >
      {children}
    </Form.Item>
  );
};

export default FormItem;
