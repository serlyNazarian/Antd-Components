import MyCard from '../card/MyCard';
import FormApp from '../form/FormApp';
import MyDivider from '../divider/MyDivider';
import MyFlexVertical from '../flex/MyFlexVertical';
import MyPageHeader from '../pageHeader/MyPageHeader';

const EditPageFormCard = ({ children }) => {
  return (
    <MyCard>
      <MyFlexVertical>
        <MyPageHeader title="Edit Page" />
        <MyDivider />
        <FormApp>
          <MyFlexVertical>{children}</MyFlexVertical>
        </FormApp>
      </MyFlexVertical>
    </MyCard>
  );
};

export default EditPageFormCard;
