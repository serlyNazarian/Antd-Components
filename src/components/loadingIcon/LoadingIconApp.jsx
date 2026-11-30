import { LoaderCircle } from 'lucide-react';
import MyLucideIcon from '../icon/MyLucideIcon';
import { UtilString } from '../../utils/UtilString';

const LoadingIconApp = ({ size, className = UtilString.EMPTY_STRING }) => {
  return (
    <MyLucideIcon
      icon={LoaderCircle}
      size={size ?? '1em'}
      className={`loading_icon_spin ${className}`.trim()}
    />
  );
};

export default LoadingIconApp;
