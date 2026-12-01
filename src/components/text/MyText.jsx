import { Typography } from 'antd';

const { Text } = Typography;

const MyText = ({ children, bold, strong = bold, ...otherProps }) => {
  return (
    <Text {...otherProps} strong={strong}>
      {children}
    </Text>
  );
};

export default MyText;
