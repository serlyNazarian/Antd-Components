import { theme } from 'antd';
import MyFlex from '../flex/MyFlex';
import NumberWithBg from './NumberWithBg';
import MyTextBold from '../text/MyTextBold';

const NumberWithBgAndTitle = ({
  title,
  number,
  bgColor,
  numbColor,
  titleColor,
  gap = 8,
}) => {
  const { token } = theme.useToken();

  return (
    <MyFlex gap={gap}>
      <NumberWithBg number={number} color={numbColor} bgColor={bgColor} />
      {title && (
        <MyTextBold style={{ color: titleColor ?? token.colorPrimary }}>
          {title}
        </MyTextBold>
      )}
    </MyFlex>
  );
};

export default NumberWithBgAndTitle;
