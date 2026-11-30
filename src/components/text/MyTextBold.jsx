import MyText from './MyText';

const MyTextBold = ({ ...otherProps }) => {
  return <MyText bold {...otherProps} />;
};

export default MyTextBold;
