import { Input } from 'antd';
import FormItem from '../form/FormItem';
import { useTranslation } from 'react-i18next';
import { UtilString } from '../../utils/UtilString';

const InputOtpFormItem = ({
  name,
  label,
  hidden,
  loading,
  disabled,
  onSuccess,
  length = 6,
  autoFocus = true,
  className = UtilString.EMPTY_STRING,
}) => {
  const { t } = useTranslation();

  const labelText = label || t('WORD_AUTHENTICATION_CODE');

  return (
    <FormItem name={name} label={labelText}>
      <Input.OTP
        length={length}
        hidden={hidden}
        autoFocus={autoFocus}
        className={className}
        disabled={disabled || loading}
        onChange={() => {
          onSuccess && onSuccess();
        }}
      />
    </FormItem>
  );
};

export default InputOtpFormItem;
