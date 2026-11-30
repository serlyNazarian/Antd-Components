import { Select } from 'antd';
import { ChevronDown } from 'lucide-react';
import MyLucideIcon from '../icon/MyLucideIcon';

const MySelect = ({
  suffixIcon = <MyLucideIcon icon={ChevronDown} strokeWidth={2} />,
  ...otherProps
}) => {
  return <Select {...otherProps} suffixIcon={suffixIcon} />;
};

export default MySelect;
