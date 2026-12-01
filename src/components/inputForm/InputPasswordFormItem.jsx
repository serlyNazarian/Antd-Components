import { Input } from 'antd';
import { useMemo } from 'react';
import FormItem from '../form/FormItem';
import { useTranslation } from 'react-i18next';

const InputPasswordFormItem = ({
  name,
  label,
  readOnly,
  placeholder,
  hidden = false,
  required = true,
  allowClear = true,
  validateComplexity = true,
}) => {
  const { t } = useTranslation();

  const rules = useMemo(() => {
    const rulesList = [
      {
        required: required && !hidden,
        message: `${t('WORD_PLEASE_INPUT_YOUR_PASSWORD')}`,
      },
    ];

    if (validateComplexity && !hidden) {
      rulesList.push({
        validator: (_, value) => {
          if (!value) return Promise.resolve();

          const hasMinLength = value.length >= 8;
          const hasUppercase = /[A-Z]/.test(value);
          const hasLowercase = /[a-z]/.test(value);
          const hasNumber = /[0-9]/.test(value);
          const hasSpecial = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value);

          if (
            hasMinLength &&
            hasUppercase &&
            hasLowercase &&
            hasNumber &&
            hasSpecial
          ) {
            return Promise.resolve();
          }

          return Promise.reject(new Error(t('WORD_PASSWORD_REQUIREMENTS')));
        },
      });
    }

    return rulesList;
  }, [hidden, required, validateComplexity, t]);

  return (
    <FormItem name={name} label={label} rules={rules} hidden={hidden}>
      <Input.Password
        readOnly={readOnly}
        autoComplete="nope"
        allowClear={allowClear}
        placeholder={placeholder || label || ''}
      />
    </FormItem>
  );
};

export default InputPasswordFormItem;
