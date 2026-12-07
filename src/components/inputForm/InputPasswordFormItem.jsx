import { Input } from 'antd';
import { useMemo } from 'react';
import FormItem from '../form/FormItem';
import { useTranslation } from 'react-i18next';

const InputPasswordFormItem = ({
  name,
  label,
  rules = [],
  placeholder,
  hidden = false,
  required = true,
  requiredMessage,
  complexityMessage,
  allowClear = true,
  autoComplete = 'nope',
  validateComplexity = true,
  ...otherProps
}) => {
  const { t } = useTranslation();

  const fieldRules = useMemo(() => {
    const rulesList = [
      {
        required: required && !hidden,
        message:
          requiredMessage ??
          t('WORD_PLEASE_INPUT_YOUR_PASSWORD', {
            defaultValue: 'Please enter your password.',
          }),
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

          return Promise.reject(
            new Error(
              complexityMessage ??
                t('WORD_PASSWORD_REQUIREMENTS', {
                  defaultValue:
                    'Use at least 8 characters, including an uppercase letter, a lowercase letter, a number, and a special character.',
                })
            )
          );
        },
      });
    }

    return [...rulesList, ...rules];
  }, [
    t,
    rules,
    hidden,
    required,
    requiredMessage,
    complexityMessage,
    validateComplexity,
  ]);

  return (
    <FormItem name={name} label={label} rules={fieldRules} hidden={hidden}>
      <Input.Password
        {...otherProps}
        allowClear={allowClear}
        autoComplete={autoComplete}
        placeholder={placeholder || label || ''}
      />
    </FormItem>
  );
};

export default InputPasswordFormItem;
