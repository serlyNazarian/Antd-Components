import MyText from './MyText';

const MyTextTitle = ({ children, ...otherProps }) => {
  return <MyText strong {...otherProps} />;
};

export default MyTextTitle;
