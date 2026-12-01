import { useMemo } from 'react';
import MySegmented from './MySegmented';
import FormItem from '../form/FormItem';

const MySegmentedFormItem = ({
  block,
  options,
  required,
  disabled,
  onChange,
  hidden = false,
  ...otherProps
}) => {
  const rules = useMemo(() => {
    return [
      {
        required: required && !hidden,
      },
    ];
  }, [hidden, required]);

  return (
    <FormItem rules={rules} required={required} hidden={hidden} {...otherProps}>
      <MySegmented
        block={block}
        options={options}
        onChange={onChange}
        disabled={disabled}
      />
    </FormItem>
  );
};

export default MySegmentedFormItem;
