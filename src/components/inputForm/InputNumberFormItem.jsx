import { forwardRef, useImperativeHandle, useMemo, useRef } from 'react';
import { InputNumber } from 'antd';
import FormItem from '../form/FormItem';
import { useTranslation } from 'react-i18next';
import { UtilString } from '../../utils/UtilString';

const InputNumberFormItem = forwardRef(
  (
    {
      name,
      label,
      onEscape,
      errorMsg,
      placeholder,
      tooltipTitle,
      classNameInput,
      hidden = false,
      controls = false,
      required = false,
      className = UtilString.EMPTY_STRING,
      ...otherProps
    },
    ref
  ) => {
    const { t } = useTranslation();

    const refComponent = useRef(null);

    useImperativeHandle(ref, () => ({
      focus: () => {
        refComponent.current.focus();
        refComponent.current.select();
      },
    }));

    const rules = useMemo(() => {
      return [
        {
          required: required && !hidden,
          message:
            errorMsg ||
            `${t('WORD_VALUE_FOR')} ${label} ${t('WORD_IS_REQUIRED')}`,
        },
      ];
    }, [errorMsg, hidden, label, required, t]);

    return (
      <FormItem
        name={name}
        label={label}
        rules={rules}
        hidden={hidden}
        tooltip={tooltipTitle}
        className={`full_width ${className}`}
        style={{ height: hidden ? 0 : undefined }}
      >
        <InputNumber
          {...otherProps}
          autoFocus={false}
          ref={refComponent}
          controls={controls}
          className={`full_width ${classNameInput}`}
          placeholder={placeholder || label || ''}
          autoComplete="nope"
          type="number"
          onFocus={() => {
            refComponent?.current?.select();
          }}
          onKeyUp={(e) => {
            if (e.key === 'Escape') {
              onEscape && onEscape();
            }
          }}
        />
      </FormItem>
    );
  }
);

export default InputNumberFormItem;
