import MyButton from './MyButton';
import MyPopconfirm from '../popconfirm/MyPopconfirm';

const MyButtonConfirm = ({ onClick, onCancel, ...otherProps }) => {
  const handleClick = (event) => {
    event.stopPropagation();
    onClick?.(event);
  };

  return (
    <MyPopconfirm {...otherProps} onCancel={onCancel && (() => onCancel())}>
      <MyButton onClick={handleClick} />
    </MyPopconfirm>
  );
};

export default MyButtonConfirm;
