import FormApp from './FormApp';
import MyCard from '../card/MyCard';
import MyFlex from '../flex/MyFlex';
import MyButtonMain from '../button/MyButtonMain';
import MyFlexVertical from '../flex/MyFlexVertical';
import MyPageHeader from '../pageHeader/MyPageHeader';
import MyDividerSmall from '../divider/MyDividerSmall';
import MyButtonSecondary from '../button/MyButtonSecondary';

const EditPageFormCard = ({
  header,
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
        {header ?? (
          <MyPageHeader
            title={title}
            fontSize={18}
            titleLevel={1}
            onBack={onBack}
            fontWeight={400}
            backLabel={backLabel}
            extraRight={headerAction}
          />
        )}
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
