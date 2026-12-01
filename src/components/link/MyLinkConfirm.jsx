import MyButtonLink from '../button/MyButtonLink';
import MyPopconfirm from '../popconfirm/MyPopconfirm';

const MyLinkConfirm = ({ disabled, onClick, ...otherProps }) => {
  return (
    <MyPopconfirm {...otherProps}>
      <MyButtonLink
        htmlType="button"
        onClick={onClick}
        disabled={disabled}
        style={{ padding: 0, ...style }}
      />
    </MyPopconfirm>
  );
};

export default MyLinkConfirm;
