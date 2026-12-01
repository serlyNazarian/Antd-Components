import MyButtonLink from '../button/MyButtonLink';
import MyPopconfirm from '../popconfirm/MyPopconfirm';

const MyLinkConfirm = ({
  label,
  style,
  onClick,
  children,
  disabled,
  ...otherProps
}) => {
  return (
    <MyPopconfirm {...otherProps}>
      <MyButtonLink
        label={label}
        htmlType="button"
        onClick={onClick}
        disabled={disabled}
        style={{ padding: 0, ...style }}
      >
        {children}
      </MyButtonLink>
    </MyPopconfirm>
  );
};

export default MyLinkConfirm;
