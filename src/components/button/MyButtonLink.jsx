import { forwardRef } from 'react';
import MyButton from './MyButton';

const MyButtonLink = forwardRef(({ ...otherProps }, ref) => {
  return <MyButton {...otherProps} ref={ref} type="link" />;
});

export default MyButtonLink;
