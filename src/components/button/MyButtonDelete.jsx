import { Trash2 } from 'lucide-react';
import MyLucideIcon from '../icon/MyLucideIcon';
import MyButtonConfirmDelete from './MyButtonConfirmDelete';

const MyButtonDelete = ({ icon, withIcon, ...otherProps }) => {
  return (
    <MyButtonConfirmDelete
      {...otherProps}
      icon={icon || (withIcon ? <MyLucideIcon icon={Trash2} /> : null)}
    />
  );
};

export default MyButtonDelete;
