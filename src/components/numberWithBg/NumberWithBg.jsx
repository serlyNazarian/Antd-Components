import { theme } from 'antd';
import MyText from '../text/MyText';

const NumberWithBg = ({ number, color, bgColor }) => {
  const { token } = theme.useToken();

  return (
    <MyText
      className="number_bg"
      style={{
        color: color ?? token.colorTextLightSolid,
        backgroundColor: bgColor ?? token.colorPrimary,
      }}
    >
      {number}
    </MyText>
  );
};

export default NumberWithBg;
