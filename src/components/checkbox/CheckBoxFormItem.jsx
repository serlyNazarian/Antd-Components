import { Checkbox } from 'antd';
import FormItem from '../form/FormItem';

const CheckBoxFormItem = ({ name, label, onChange }) => {
  return (
    <FormItem name={name} valuePropName="checked">
      <Checkbox
        onChange={(e) => {
          onChange && onChange(e.target.checked);
        }}
      >
        {label}
      </Checkbox>
    </FormItem>
  );
};

export default CheckBoxFormItem;
