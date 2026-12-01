import { Popconfirm } from 'antd';
import { useTranslation } from 'react-i18next';

const MyPopconfirm = ({ title, okText, cancelText, ...otherProps }) => {
  const { t } = useTranslation();

  return (
    <Popconfirm
      {...otherProps}
      okText={okText || t('WORD_YES')}
      title={title || t('WORD_ARE_YOU_SURE')}
      cancelText={cancelText || t('WORD_NO')}
    />
  );
};

export default MyPopconfirm;
