import { theme } from 'antd';
import MyLucideIcon from '../icon/MyLucideIcon';
import MyFlexVertical from '../flex/MyFlexVertical';
import { ChevronUp, ChevronDown } from 'lucide-react';

const MyDefaultSortArrows = ({ sortOrder }) => {
  const { token } = theme.useToken();

  const activeOrder =
    typeof sortOrder === 'string' ? sortOrder : sortOrder?.sortOrder;

  const getColor = (order) =>
    activeOrder === order ? token.colorPrimary : token.colorTextSecondary;

  return (
    <div style={{ marginLeft: '8px', display: 'inline-block' }}>
      <MyFlexVertical gap={0}>
        <MyLucideIcon
          size={12}
          strokeWidth={2}
          icon={ChevronUp}
          color={getColor('ascend')}
        />
        <MyLucideIcon
          size={12}
          strokeWidth={2}
          icon={ChevronDown}
          color={getColor('descend')}
        />
      </MyFlexVertical>
    </div>
  );
};

export default MyDefaultSortArrows;
