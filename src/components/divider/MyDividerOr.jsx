import MyDividerSmall from './MyDividerSmall';
import { useTranslation } from 'react-i18next';

const MyDividerOr = ({ label }) => {
  const { t } = useTranslation();

  const styles = {
    fontSize: 14,
  };

  return (
    <MyDividerSmall style={styles}>
      {label || t('WORD_OR_WITH_EMAIL')}
    </MyDividerSmall>
  );
};

export default MyDividerOr;
