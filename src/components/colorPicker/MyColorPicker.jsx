import { ColorPicker } from 'antd';
import FormItem from '../form/FormItem';

const MyColorPicker = ({
  name,
  label,
  color,
  hidden,
  onChange,
  layout = 'horizontal',
  ...otherProps
}) => {
  return (
    <FormItem
      name={name}
      label={label}
      hidden={hidden}
      layout={layout}
      className="my_color_row"
      getValueFromEvent={(_, ee) => ee}
    >
      <ColorPicker
        {...otherProps}
        value={color}
        disabled={false}
        onChange={(_, ee) => onChange && onChange(ee)}
      />
    </FormItem>
  );
};

export default MyColorPicker;
