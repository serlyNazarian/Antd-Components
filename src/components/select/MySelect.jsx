import { Select } from 'antd';
import { ChevronDown } from 'lucide-react';
import MyLucideIcon from '../icon/MyLucideIcon';

const MySelect = ({
  suffix = <MyLucideIcon icon={ChevronDown} strokeWidth={2} />,
  ...otherProps
}) => {
  return <Select {...otherProps} suffix={suffix} />;
};

export default MySelect;
