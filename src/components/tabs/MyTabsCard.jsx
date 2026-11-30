import MyTabs from './MyTabs';

const MyTabsCard = ({ ...otherProps }) => {
  return <MyTabs {...otherProps} type="card" size="large" />;
};

export default MyTabsCard;
