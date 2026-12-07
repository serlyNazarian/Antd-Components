import MySwitch from './MySwitch';
import FormItem from '../form/FormItem';
import { CircleAlert } from 'lucide-react';
import MyLucideIcon from '../icon/MyLucideIcon';

const MySwitchFormItem = ({
  name,
  label,
  required,
  tooltipTitle,
  ...otherProps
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
      <MySwitch {...otherProps} />
    </FormItem>
  );
};

export default MySwitchFormItem;
