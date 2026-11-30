import MySwitch from './MySwitch';
import FormItem from '../form/FormItem';
import { CircleAlert } from 'lucide-react';
import MyLucideIcon from '../icon/MyLucideIcon';

const MySwitchFormItem = ({
  name,
  label,
  onChange,
  disabled,
  required,
  tooltipTitle,
}) => {
  return (
    <FormItem
      name={name}
      label={label}
      layout="horizontal"
      required={required}
      valuePropName="checked"
      tooltip={
        tooltipTitle
          ? {
              title: tooltipTitle,
              icon: <MyLucideIcon icon={CircleAlert} />,
            }
          : null
      }
    >
      <MySwitch onChange={onChange} disabled={disabled} />
    </FormItem>
  );
};

export default MySwitchFormItem;
