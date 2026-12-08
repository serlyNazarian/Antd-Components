import { Typography } from 'antd';

const MyText = ({
  children,
  bold,
  strong = bold,
  level,
  fontSize,
  fontWeight,
  style,
  ...otherProps
}) => {
  const Text = level == null ? Typography.Text : Typography.Title;

  return (
    <Text
      {...otherProps}
      level={level ?? undefined}
      strong={strong}
      style={{ fontSize, fontWeight, ...style }}
    >
      {children}
    </Text>
  );
};

export default MyText;
