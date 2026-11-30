import FormItem from '../form/FormItem';
import MyCheckBox from '../checkbox/MyCheckBox';

const CheckBoxFormItem = ({ name, label, onChange }) => {
  return (
    <FormItem name={name} valuePropName="checked">
      <MyCheckBox
        onChange={(e) => {
          onChange && onChange(e.target.checked);
        }}
      >
        {label}
      </MyCheckBox>
    </FormItem>
  );
};

export default CheckBoxFormItem;
