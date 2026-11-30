import { Tag } from 'antd';

const MyTag = ({ label, ...otherProps }) => {
  return (
    <Tag {...otherProps} className="text_align_center">
      {label}
    </Tag>
  );
};

export default MyTag;
