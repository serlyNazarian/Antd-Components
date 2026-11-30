import MyText from '../text/MyText';
import MyFlex from '../flex/MyFlex';
import { ChevronLeft } from 'lucide-react';
import MyTextBold from '../text/MyTextBold';
import MyLucideIcon from '../icon/MyLucideIcon';

const MyPageHeader = ({
  title,
  onBack,
  subTitle,
  extraLeft,
  extraRight,
  fontSize = 20,
}) => {
  return (
    <MyFlex align="center" justify="space-between" style={{ height: 40 }}>
      <MyFlex>
        <MyFlex align="center">
          {onBack && (
            <div className="arrow_icon link_cursor">
              <MyLucideIcon
                strokeWidth={2}
                onClick={onBack}
                icon={ChevronLeft}
              />
            </div>
          )}
          {title && <MyTextBold fontSize={fontSize}>{title}</MyTextBold>}
        </MyFlex>
        {subTitle && <MyText>{subTitle}</MyText>}
        <MyFlex align="center">{extraLeft}</MyFlex>
      </MyFlex>
      <MyFlex align="center">{extraRight}</MyFlex>
    </MyFlex>
  );
};

export default MyPageHeader;
