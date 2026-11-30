import { Typography } from 'antd';

const { Text } = Typography;

const MyText = ({ size, children, bold = false, style, ...otherProps }) => {
  return (
    <Text
      {...otherProps}
      style={{
        fontSize: size,
        fontWeight: bold ? 'bold' : 'normal',
        ...style,
      }}
      strong={bold}
    >
      {children}
    </Text>
  );
};

export default MyText;
