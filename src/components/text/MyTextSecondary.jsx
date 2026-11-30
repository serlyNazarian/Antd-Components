import MyText from './MyText';

const MyTextSecondary = ({ ...otherProps }) => {
  return <MyText type="secondary" {...otherProps} />;
};

export default MyTextSecondary;
