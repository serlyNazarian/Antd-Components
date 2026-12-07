import { Input } from 'antd';
import { useMemo } from 'react';
import { Lock } from 'lucide-react';
import FormItem from '../form/FormItem';
import { useTranslation } from 'react-i18next';
import MyLucideIcon from '../icon/MyLucideIcon';
import { UtilString } from '../../utils/UtilString';

const InputPasswordConfirmFormItem = ({
  name,
  label,
  rules = [],
  placeholder,
  hidden = false,
  requiredMessage,
  mismatchMessage,
  required = true,
  allowClear = true,
  autoComplete = 'nope',
  prefix = <MyLucideIcon icon={Lock} />,
  className = UtilString.EMPTY_STRING,
  classNameInput = UtilString.EMPTY_STRING,
  ...otherProps
}) => {
  const { t } = useTranslation();

  const fieldRules = useMemo(() => {
    return [
      {
        required: required && !hidden,
        message:
          requiredMessage ??
          t('WORD_PLEASE_CONFIRM_YOUR_PASSWORD', {
            defaultValue: 'Please confirm your password.',
          }),
      },
      ({ getFieldValue }) => ({
        validator(_, value) {
          if (!value || getFieldValue('password') === value) {
            return Promise.resolve();
          }
          return Promise.reject(
            new Error(
              mismatchMessage ??
                t('WORD_THE_TWOPASSWORDS_THAT_YOU_ENTERED_DO_NOT_MATCH', {
                  defaultValue: 'The passwords do not match.',
                })
            )
          );
        },
      }),
      ...rules,
    ];
  }, [hidden, required, requiredMessage, mismatchMessage, rules, t]);

  return (
    <FormItem
      name={name}
      label={label}
      hidden={hidden}
      rules={fieldRules}
      className={className}
      dependencies={['password']}
    >
      <Input.Password
        {...otherProps}
        prefix={prefix}
        allowClear={allowClear}
        className={classNameInput}
        autoComplete={autoComplete}
        placeholder={placeholder || label || ''}
      />
    </FormItem>
  );
};

export default InputPasswordConfirmFormItem;
