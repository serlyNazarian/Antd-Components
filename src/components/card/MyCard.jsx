import { Card } from 'antd';

const MyCard = ({ children, ...otherProps }) => {
  return <Card {...otherProps}>{children}</Card>;
};

export default MyCard;
