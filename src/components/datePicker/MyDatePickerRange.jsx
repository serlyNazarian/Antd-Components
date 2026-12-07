import { DatePicker } from 'antd';
import MyFlex from '../flex/MyFlex';
import useWindowSize from '../../hooks/UseWindowSize';

const defaultPlaceholder = ['From', 'To'];

export default function MyDatePickerRange({
  onChange,
  value = null,
  format = 'DD/MM/YYYY',
  placeholder = defaultPlaceholder,
  inputReadOnly = true,
  ...otherProps
}) {
  const { width } = useWindowSize();

  const [start = null, end = null] = value ?? [];

  const inputProps = { format, inputReadOnly };

  function changeRange(nextStart = null, nextEnd = null) {
    onChange?.(nextStart || nextEnd ? [nextStart, nextEnd] : null);
  }

  if (width >= 768) {
    return (
      <DatePicker.RangePicker
        {...otherProps}
        {...inputProps}
        value={value}
        placeholder={placeholder}
        allowEmpty={[true, true]}
        onChange={(range) => changeRange(range?.[0], range?.[1])}
      />
    );
  }

  const {
    disabled,
    disabledDate,
    disabledTime,
    showTime,
    id,
    separator,
    presets,
    ranges,
    order,
    mode,
    pickerValue,
    defaultPickerValue,
    onPickerValueChange,
    onCalendarChange,
    onPanelChange,
    onOk,
    ...mobileProps
  } = otherProps;

  return (
    <MyFlex wrap gap={8}>
      {['start', 'end'].map((endpoint, index) => {
        const isStart = endpoint === 'start';
        const from = (isStart ? end : start) ?? undefined;
        const timeOptions = showTime &&
          typeof showTime === 'object' && {
            ...showTime,
            defaultValue: showTime.defaultValue?.[index],
            defaultOpenValue: showTime.defaultOpenValue?.[index],
            disabledTime: showTime.disabledTime
              ? (date) => showTime.disabledTime(date, endpoint, { from })
              : undefined,
          };

        return (
          <DatePicker
            key={endpoint}
            {...mobileProps}
            {...inputProps}
            id={id?.[endpoint]}
            value={isStart ? start : end}
            placeholder={placeholder[index]}
            onChange={(date) =>
              isStart ? changeRange(date, end) : changeRange(start, date)
            }
            disabled={Array.isArray(disabled) ? disabled[index] : disabled}
            disabledDate={(date, info) =>
              Boolean(
                (from &&
                  (isStart
                    ? date.isAfter(from, 'day')
                    : date.isBefore(from, 'day'))) ||
                disabledDate?.(date, { ...info, from })
              )
            }
            disabledTime={
              disabledTime && ((date) => disabledTime(date, endpoint, { from }))
            }
            showTime={timeOptions || showTime}
          />
        );
      })}
    </MyFlex>
  );
}
