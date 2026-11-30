import { forwardRef, useImperativeHandle, useState } from 'react';
import InputText from './InputText';
import { Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import MyLucideIcon from '../icon/MyLucideIcon';
import { UtilString } from '../../utils/UtilString';

const SearchInput = forwardRef(({ ...otherProps }, ref) => {
  const { t } = useTranslation();

  const [searchValue, setSearchValue] = useState(UtilString.EMPTY_STRING);

  useImperativeHandle(ref, () => ({
    clear: () => {
      setSearchValue('');
    },
  }));

  return (
    <InputText
      {...otherProps}
      value={searchValue}
      style={{ maxWidth: 250 }}
      onChange={setSearchValue}
      placeholder={t('WORD_SEARCH')}
      prefix={<MyLucideIcon icon={Search} />}
    />
  );
});

export default SearchInput;
