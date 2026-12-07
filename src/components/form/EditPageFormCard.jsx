import FormApp from './FormApp';
import { Typography } from 'antd';
import MyCard from '../card/MyCard';
import MyFlex from '../flex/MyFlex';
import { ChevronLeft } from 'lucide-react';
import MyButtonMain from '../button/MyButtonMain';
import MyButtonText from '../button/MyButtonText';
import MyFlexVertical from '../flex/MyFlexVertical';
import MyDividerSmall from '../divider/MyDividerSmall';
import MyButtonSecondary from '../button/MyButtonSecondary';

const EditPageFormCard = ({
  loading,
  onBack,
  children,
  onCancel,
  cardProps,
  submitLabel,
  headerAction,
  backLabel = 'Back',
  title = 'Edit Page',
  cancelLabel = 'Cancel',
  ...otherProps
}) => {
  const { className = '', ...otherCardProps } = cardProps ?? {};

  return (
    <MyCard
      size="small"
      {...otherCardProps}
      loading={loading}
      className={`max_width_650px ${className}`}
    >
      <MyFlexVertical gap={0}>
        <MyFlex align="center" gap={5} wrap>
          {onBack && (
            <MyButtonText
              title={backLabel}
              htmlType="button"
              onClick={onBack}
              aria-label={backLabel}
              icon={<ChevronLeft size={18} />}
            />
          )}
          <Typography.Title level={1} className="edit_page_form_title">
            {title}
          </Typography.Title>
          {headerAction}
        </MyFlex>
        <MyDividerSmall />
        <FormApp {...otherProps}>
          <MyFlexVertical gap={30}>
            <MyFlexVertical>{children}</MyFlexVertical>
            {(onCancel || submitLabel != null) && (
              <MyFlex align="center" wrap>
                {onCancel && (
                  <MyButtonSecondary
                    size="large"
                    htmlType="button"
                    onClick={onCancel}
                  >
                    {cancelLabel}
                  </MyButtonSecondary>
                )}
                {submitLabel != null && (
                  <MyButtonMain size="large" htmlType="submit">
                    {submitLabel}
                  </MyButtonMain>
                )}
              </MyFlex>
            )}
          </MyFlexVertical>
        </FormApp>
      </MyFlexVertical>
    </MyCard>
  );
};

export default EditPageFormCard;
