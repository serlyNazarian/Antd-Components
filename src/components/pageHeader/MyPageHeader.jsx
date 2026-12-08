import MyText from '../text/MyText';
import MyFlex from '../flex/MyFlex';
import { ChevronLeft } from 'lucide-react';
import MyLucideIcon from '../icon/MyLucideIcon';

const MyPageHeader = ({
  title,
  onBack,
  fontSize,
  subTitle,
  extraLeft,
  fontWeight,
  extraRight,
  titleLevel,
  backLabel = 'Back',
}) => {
  return (
    <MyFlex wrap align="center" className="page_header min_height_40">
      <MyFlex align="center" wrap>
        <MyFlex align="center" gap={5} className="page_header_title_row">
          {onBack && (
            <div
              onClick={onBack}
              title={backLabel}
              className="page_header_back link_cursor padding_10"
            >
              <MyLucideIcon strokeWidth={2} icon={ChevronLeft} />
            </div>
          )}
          {title != null && (
            <MyText
              level={titleLevel}
              fontSize={fontSize}
              fontWeight={fontWeight}
              bold={titleLevel == null && fontWeight == null}
            >
              {title}
            </MyText>
          )}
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
