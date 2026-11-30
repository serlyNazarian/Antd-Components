import { Copy } from 'lucide-react';
import UtilNotify from '../../utils/UtilNotify';
import MyLucideIcon from '../icon/MyLucideIcon';
import MyButtonSecondary from '../button/MyButtonSecondary';

const MyButtonCopy = ({
  label,
  successMessage = 'Copied to clipboard',
  errorMessage = 'Failed to copy to clipboard',
}) => {
  const handleCopy = async () => {
    if (!navigator?.clipboard?.writeText) {
      UtilNotify.warning(errorMessage);
      return;
    }

    try {
      await navigator.clipboard.writeText(String(label || ''));
      UtilNotify.success(successMessage);
    } catch (error) {
      UtilNotify.error(errorMessage);
    }
  };

  return (
    <MyButtonSecondary
      label={label}
      onClick={handleCopy}
      suffixIcon={<MyLucideIcon icon={Copy} />}
    />
  );
};

export default MyButtonCopy;
