import MyText from './MyText';

const MyTextBold = ({ ...otherProps }) => {
  return <MyText strong {...otherProps} />;
};

export default MyTextBold;
