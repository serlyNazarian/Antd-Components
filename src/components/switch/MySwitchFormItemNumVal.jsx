import MySwitch from './MySwitch';
import FormItem from '../form/FormItem';
import { CircleAlert } from 'lucide-react';
import MyLucideIcon from '../icon/MyLucideIcon';

const MySwitchFormItemNumVal = ({
  name,
  label,
  hidden,
  required,
  tooltipTitle,
  checkedValue = 1,
  uncheckedValue = 2,
  ...otherProps
}) => {
  return (
    <FormItem
      name={name}
      label={label}
      hidden={hidden}
      layout="horizontal"
      required={required}
      valuePropName="checked"
      getValueFromEvent={(checked) => (checked ? checkedValue : uncheckedValue)}
      getValueProps={(value) => ({
        checked: value === checkedValue,
      })}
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

export default MySwitchFormItemNumVal;
