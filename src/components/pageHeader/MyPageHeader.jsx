import { Typography } from 'antd';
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
  titleLevel,
  backLabel = 'Back',
}) => {
  const Title = titleLevel == null ? MyTextBold : Typography.Title;

  return (
    <MyFlex wrap align="center" className="page_header min_height_40">
      <MyFlex align="center" wrap>
        <MyFlex align="center" gap={5}>
          {onBack && (
            <div
              onClick={onBack}
              title={backLabel}
              className="link_cursor padding_10"
            >
              <MyLucideIcon strokeWidth={2} icon={ChevronLeft} />
            </div>
          )}
          {title != null && <Title level={titleLevel}>{title}</Title>}
        </MyFlex>
        {subTitle && <MyText>{subTitle}</MyText>}
        {extraLeft != null && (
          <MyFlex align="center" wrap>
            {extraLeft}
          </MyFlex>
        )}
      </MyFlex>
      {extraRight != null && (
        <MyFlex wrap align="center">
          {extraRight}
        </MyFlex>
      )}
    </MyFlex>
  );
};

export default MyPageHeader;
