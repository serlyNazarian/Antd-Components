import { Form } from 'antd';
import LoadingIconApp from '../loadingIcon/LoadingIconApp';

const FormApp = ({
  loading,
  children,
  onFinishFailed,
  size = 'middle',
  name = 'FormApp',
  preserve = false,
  layout = 'vertical',
  autoComplete = 'off',
  validateTrigger = ['onSubmit'],
  ...otherProps
}) => {
  const handleonFinishFailed = (error) => {
    console.warn('Error : ', error);
    onFinishFailed && onFinishFailed(error);
  };

  return (
    <Form
      {...otherProps}
      name={name}
      size={size}
      layout={layout}
      preserve={preserve}
      autoComplete={autoComplete}
      validateTrigger={validateTrigger}
      onFinishFailed={handleonFinishFailed}
      scrollToFirstError
    >
      {loading ? <LoadingIconApp /> : children}
    </Form>
  );
};

export default FormApp;
