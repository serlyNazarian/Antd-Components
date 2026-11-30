import { cloneElement, memo } from 'react';

const MyIcon = ({
  icon,
  style,
  color,
  rotate,
  onClick,
  size = 28,
  ...otherProps
}) => {
  return (
    <span className="anticon" style={style} onClick={onClick}>
      {cloneElement(icon, { size, rotate, color, ...otherProps })}
    </span>
  );
};

export default memo(MyIcon);
