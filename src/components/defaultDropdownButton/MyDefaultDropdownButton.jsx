import { Dropdown } from 'antd';
import { ChevronDown } from 'lucide-react';
import MyLucideIcon from '../icon/MyLucideIcon';
import { UtilArray } from '../../utils/UtilArray';

const MyDefaultDropdownButton = ({
  size,
  title,
  width,
  onClick,
  titleIcon,
  onItemClick,
  className = '',
  dropdownMenuItems = UtilArray.EMPTY_ARRAY,
}) => {
  return (
    <Dropdown.Button
      className={className}
      type="primary"
      onClick={onClick}
      menu={{
        items: dropdownMenuItems,
        onClick: onItemClick,
      }}
      icon={<MyLucideIcon icon={ChevronDown} style={{ color: 'white' }} />}
      trigger={['click']}
      size={size}
    >
      <div style={{ width: width }}>
        {titleIcon ? (
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {titleIcon}
            {title}
          </div>
        ) : (
          title
        )}
      </div>
    </Dropdown.Button>
  );
};

export default MyDefaultDropdownButton;
