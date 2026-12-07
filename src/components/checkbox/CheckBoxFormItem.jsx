import FormItem from '../form/FormItem';
import MyCheckBox from '../checkbox/MyCheckBox';

const CheckBoxFormItem = ({ name, label, onChange, ...otherProps }) => {
  return (
    <FormItem name={name} valuePropName="checked">
      <MyCheckBox
        {...otherProps}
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
