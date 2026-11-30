import { Select } from 'antd';
import { ChevronDown } from 'lucide-react';
import MyLucideIcon from '../icon/MyLucideIcon';

const MySelect = ({ ...otherProps }) => {
  return (
    <Select
      {...otherProps}
      suffixIcon={
        suffixIcon || <MyLucideIcon icon={ChevronDown} strokeWidth={2} />
      }
    />
  );
};

export default MySelect;
