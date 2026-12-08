import type {
  ComponentProps,
  CSSProperties,
  ForwardRefExoticComponent,
  MouseEventHandler,
  ReactElement,
  ReactNode,
  RefAttributes,
} from 'react';
import type {
  AlertProps,
  BadgeProps,
  ButtonProps,
  CardProps,
  CheckboxProps,
  ColorPickerProps,
  ConfigProviderProps,
  DatePicker,
  DividerProps,
  DrawerProps,
  FlexProps,
  FormItemProps,
  FormProps,
  ImageProps,
  Input,
  InputNumberProps,
  InputProps,
  InputRef,
  LayoutProps,
  ListProps,
  MenuProps,
  ModalProps,
  PaginationProps,
  PopconfirmProps,
  SegmentedProps,
  SelectProps,
  SpaceProps,
  StatisticProps,
  StepsProps,
  SwitchProps,
  TableProps,
  TabsProps,
  TagProps,
  ThemeConfig,
  TooltipProps,
  Typography,
} from 'antd';
import type { Dayjs } from 'dayjs';
import type { LucideIcon, LucideProps } from 'lucide-react';
import type { LinkProps } from 'react-router-dom';

type Wrapper<Props> = (props: Props) => ReactElement | null;
type RefWrapper<Props, Handle> = ForwardRefExoticComponent<
  Props & RefAttributes<Handle>
>;
type Children = { children?: ReactNode };
type Label = { label?: ReactNode };
type Field = Pick<FormItemProps, 'name' | 'label' | 'required' | 'hidden'>;
type InputField = Pick<
  InputProps,
  'readOnly' | 'placeholder' | 'autoComplete' | 'allowClear'
>;
type Validation = Pick<FormItemProps, 'rules'> & { requiredMessage?: string };
type TextProps = ComponentProps<typeof Typography.Text> & { bold?: boolean };
type TextAreaProps = ComponentProps<typeof Input.TextArea>;
type PasswordProps = ComponentProps<typeof Input.Password>;
export type MyDateRange = [start: Dayjs | null, end: Dayjs | null] | null;
export type MyDatePickerRangeProps = Omit<
  ComponentProps<typeof DatePicker.RangePicker>,
  'allowEmpty' | 'defaultValue' | 'onChange' | 'ref' | 'value'
> & {
  value?: MyDateRange;
  onChange?: (range: MyDateRange) => void;
};
export const MyDatePickerRange: Wrapper<MyDatePickerRangeProps>;

type OtpProps = ComponentProps<typeof Input.OTP>;
type ButtonOptions = ButtonProps &
  Label & {
    form?: string;
    suffixIcon?: ReactNode;
    width?: CSSProperties['width'];
  };
type Size = CSSProperties['width'];
type SortOrder = 'ascend' | 'descend' | null;

export type MyPaginationProps = PaginationProps;
export const MyPagination: Wrapper<MyPaginationProps>;

export interface MyTableFooterContext<Row> {
  rows: readonly Row[];
  total: number;
  shown: number;
  page: number;
  pageSize: number;
  pagination: ReactElement;
}

export type MyTableProps<Row extends object = Record<string, unknown>> = Omit<
  TableProps<Row>,
  'footer'
> & {
  page?: number;
  total?: number;
  pageSize?: number;
  onChangePage?: PaginationProps['onChange'];
  onShowSizeChange?: PaginationProps['onShowSizeChange'];
  pageSizeOptions?: PaginationProps['pageSizeOptions'];
  showSizeChanger?: PaginationProps['showSizeChanger'];
  footer?: ReactNode;
  renderFooter?: (context: MyTableFooterContext<Row>) => ReactNode;
  noFooter?: boolean;
  tableClassName?: string;
};
export function MyTable<Row extends object>(
  props: MyTableProps<Row>
): ReactElement;

export type InputEmailFormItemProps = Omit<FormItemProps, 'children'> &
  InputField &
  Validation & {
    suffix?: ReactNode;
    bordered?: boolean;
    classNameInput?: string;
    invalidEmailMessage?: string;
  };
export type InputPasswordFormItemProps = Field &
  Omit<PasswordProps, 'name' | 'children'> &
  Validation & {
    validateComplexity?: boolean;
    complexityMessage?: string;
  };
export type InputPasswordConfirmFormItemProps = Field &
  Omit<PasswordProps, 'name' | 'children'> &
  Validation & {
    mismatchMessage?: string;
    classNameInput?: string;
  };
export const InputEmailFormItem: Wrapper<InputEmailFormItemProps>;
export const InputPasswordFormItem: Wrapper<InputPasswordFormItemProps>;
export const InputPasswordConfirmFormItem: Wrapper<InputPasswordConfirmFormItemProps>;

type SelectOption = NonNullable<SelectProps['options']>[number];
type SelectBaseOption = NonNullable<
  SelectProps<unknown, SelectOption>['options']
>[number];
type SelectSuffixState = {
  disabled: boolean;
  loading: boolean;
  open: boolean;
  showSearch: boolean;
};
export type MySelectProps<
  Value = unknown,
  Option extends SelectBaseOption = SelectOption,
> = Omit<SelectProps<Value, Option>, 'suffix' | 'suffixIcon'> & {
  suffix?: ReactNode | ((state: SelectSuffixState) => ReactNode);
};
export type MySelectFormItemProps<
  Value = unknown,
  Option extends SelectBaseOption = SelectOption,
> = Omit<MySelectProps<Value, Option>, 'label' | 'name'> &
  Field & {
    block?: boolean;
    width?: Size;
    errorMessage?: string;
    tooltipTitle?: FormItemProps['tooltip'];
  };
export function MySelect<
  Value = unknown,
  Option extends SelectBaseOption = SelectOption,
>(props: MySelectProps<Value, Option>): ReactElement;
export function MySelectFormItem<
  Value = unknown,
  Option extends SelectBaseOption = SelectOption,
>(props: MySelectFormItemProps<Value, Option>): ReactElement;

export interface MyDrawerHandle {
  showDrawer(): void;
  closeDrawer(): void;
}
export type MyDrawerProps = DrawerProps &
  Label & {
    formName?: string;
    icon?: ReactNode;
    loading?: boolean;
    showTrigger?: boolean;
    showFormActions?: boolean;
    onOpenChange?: (open: boolean) => void;
  };
export const MyDrawer: RefWrapper<MyDrawerProps, MyDrawerHandle>;
export const MyDrawerFilter: RefWrapper<
  DrawerProps & { formName?: string },
  MyDrawerHandle
>;
export const MyDrawerButtons: Wrapper<{
  closeDrawer?: () => void;
  formName?: string;
}>;

export interface WindowSize {
  width: number;
  height: number;
  isWatch: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isLaptop: boolean;
  isDesktop: boolean;
  isBigScreen: boolean;
  isSmallScreen: boolean;
  devicePixelRatio: number;
}
export function useWindowSize(): WindowSize;

export const MyAlert: Wrapper<AlertProps>;
export const MyBadge: Wrapper<BadgeProps>;
export const MyButton: RefWrapper<
  ButtonOptions,
  HTMLButtonElement | HTMLAnchorElement
>;
export const MyButtonLink: typeof MyButton;
export const MyButtonRound: typeof MyButton;
export const MyButtonDanger: Wrapper<ButtonOptions>;
export const MyButtonDelete: Wrapper<ButtonOptions & { withIcon?: boolean }>;
export const MyButtonFilled: Wrapper<ButtonOptions>;
export const MyButtonMain: Wrapper<ButtonOptions>;
export const MyButtonPageHeader: Wrapper<ButtonOptions>;
export const MyButtonSecondary: Wrapper<ButtonOptions>;
export const MyButtonText: Wrapper<ButtonOptions>;
type ConfirmButton = ButtonOptions &
  Pick<PopconfirmProps, 'onCancel' | 'okText' | 'cancelText'>;
export const MyButtonConfirm: Wrapper<ConfirmButton>;
export const MyButtonConfirmDelete: Wrapper<ConfirmButton>;
export const MyButtonRoundConfirmDelete: RefWrapper<
  ConfirmButton,
  HTMLButtonElement | HTMLAnchorElement
>;
export const MyButtonCopy: Wrapper<{
  label?: string;
  successMessage?: string;
  errorMessage?: string;
}>;

export const MyCard: Wrapper<CardProps>;
export const MyCardTransparent: Wrapper<CardProps>;
export const CheckBoxFormItem: Wrapper<
  Pick<Field, 'name' | 'label'> &
    Omit<CheckboxProps, 'name' | 'children' | 'onChange'> & {
      onChange?: (checked: boolean) => void;
    }
>;
export const MyCheckBox: Wrapper<CheckboxProps>;
export const MyColorPicker: Wrapper<
  Field &
    Omit<ColorPickerProps, 'value' | 'onChange'> & {
      color?: ColorPickerProps['value'];
      layout?: FormProps['layout'];
      onChange?: (color: string) => void;
    }
>;
export const CopyableTextBg: Wrapper<{ label?: string }>;
export const MyDataEmpty: Wrapper<{ description?: ReactNode }>;
export const Div: RefWrapper<ComponentProps<'div'>, HTMLDivElement>;
export const MyDivider: Wrapper<DividerProps>;
export const MyDividerOr: Wrapper<Label>;
export const MyDividerSmall: Wrapper<DividerProps>;
export type EditPageFormCardProps<Values = unknown> = Omit<
  FormProps<Values>,
  'title'
> & {
  title?: ReactNode;
  header?: ReactNode;
  headerAction?: ReactNode;
  loading?: boolean;
  cardProps?: Omit<CardProps, 'children' | 'loading'>;
  onBack?: ButtonProps['onClick'];
  backLabel?: string;
  onCancel?: ButtonProps['onClick'];
  cancelLabel?: ReactNode;
  submitLabel?: ReactNode;
};
export function EditPageFormCard<Values = unknown>(
  props: EditPageFormCardProps<Values>
): ReactElement;
export const MyDropDown: RefWrapper<
  Children &
    Pick<SpaceProps, 'align' | 'className'> & {
      gap?: CSSProperties['gap'];
      padding?: CSSProperties['padding'];
      marginTop?: CSSProperties['marginTop'];
      popupRender?: ReactNode;
      onOpenChange?: (open: boolean) => void;
      arrow?: boolean;
      disableMarginTop?: boolean;
      items?: MenuProps['items'];
    },
  HTMLDivElement
>;

export const MyFlex: Wrapper<FlexProps & { block?: boolean }>;
export const MyFlexCenter: Wrapper<FlexProps>;
export const MyFlexVertical: typeof MyFlex;
export function FormApp<Values = unknown>(
  props: FormProps<Values> & { loading?: boolean; autoComplete?: string }
): ReactElement;
export const FormItem: Wrapper<FormItemProps & { placeholder?: string }>;
export const MyLucideIcon: RefWrapper<
  LucideProps & {
    icon: LucideIcon;
    onClick?: MouseEventHandler<HTMLSpanElement>;
  },
  HTMLSpanElement
>;
export const MyIcon: Wrapper<
  ComponentProps<'span'> & {
    icon: ReactElement;
    color?: string;
    rotate?: number;
    size?: number;
  }
>;
export const MyImage: Wrapper<ImageProps>;
export const MyDefaultSortArrows: Wrapper<{
  sortOrder?: SortOrder | { sortOrder?: SortOrder };
}>;

export const InputText: Wrapper<
  Omit<InputProps, 'children' | 'onClear' | 'onChange' | 'onPressEnter'> &
    Label & {
      onClear?: () => void;
      onChange?: (value: string) => void;
      onPressEnter?: (value: string) => void;
    }
>;
type TextField = Field & {
  className?: string;
  classNameInput?: string;
};
export const InputTextFormItem: Wrapper<
  TextField &
    Omit<InputProps, 'name' | 'children' | 'onChange' | 'onPressEnter'> & {
      onChange?: (value: string) => void;
      onPressEnter?: (value: string) => void;
      errorMessage?: string;
    }
>;
export const InputTextAreaFormItem: Wrapper<
  TextField & Omit<TextAreaProps, 'name' | 'children'> & { bordered?: boolean }
>;
export const InputNumberFormItem: RefWrapper<
  Field &
    InputNumberProps & {
      errorMsg?: string;
      classNameInput?: string;
      onEscape?: () => void;
      tooltipTitle?: FormItemProps['tooltip'];
    },
  { focus(): void }
>;
export const MySearchInput: RefWrapper<
  ComponentProps<typeof Input.Search>,
  InputRef
>;

export const OutsideLayout: Wrapper<LayoutProps & { isCenter?: boolean }>;
export const MyLink: Wrapper<
  Omit<LinkProps, 'to'> &
    Label & { path?: string; search?: string; _blank?: boolean }
>;
export const MyLinkA: Wrapper<
  ComponentProps<'a'> &
    Label & { bold?: boolean; blank?: boolean; underline?: boolean }
>;
export const MyLinkConfirm: Wrapper<
  PopconfirmProps & Label & Pick<ButtonProps, 'disabled' | 'onClick'>
>;
export function MyList<Item>(
  props: Omit<ListProps<Item>, 'renderItem'> & {
    data?: Item[];
    emptyText?: ReactNode;
    renderItem?: (item: Item, index: number) => ReactNode;
    onSelectItem?: (item: Item) => void;
  }
): ReactElement;
export const LoadingIconApp: Wrapper<{ size?: number; className?: string }>;
export const LoadingIconAppAbsolute: Wrapper<{ size?: number }>;
export const LoadingIconAppCenter: Wrapper<{
  size?: number;
  divHeight?: Size;
  style?: CSSProperties;
}>;

type ModalActions = {
  form?: string;
  danger?: boolean;
  labelOk?: ReactNode;
  disableOk?: boolean;
  footerExtra?: ReactNode;
};
export const MyModal: RefWrapper<
  ModalProps &
    ModalActions & {
      onClose?: () => void;
      onVisibleChange?: (visible: boolean) => void;
      loading?: boolean;
      saving?: boolean;
      height?: Size;
      minHeight?: Size;
      trigerText?: ReactNode;
    },
  { open(): void; close(): void }
>;
export const MyModalFooter: Wrapper<
  ModalActions &
    Pick<ModalProps, 'onOk'> & {
      loading?: boolean;
      handleCancel?: MouseEventHandler;
    }
>;
export const MyOtpInput: Wrapper<
  OtpProps & { otpLength?: number; onComplete?: (value: string) => void }
>;
export const InputOtpFormItem: Wrapper<
  Field &
    Pick<OtpProps, 'length' | 'className' | 'disabled' | 'autoFocus'> & {
      loading?: boolean;
      onSuccess?: (value: string) => void;
    }
>;
export const MyPageHeader: Wrapper<{
  title?: ReactNode;
  subTitle?: ReactNode;
  extraLeft?: ReactNode;
  extraRight?: ReactNode;
  onBack?: MouseEventHandler;
  backLabel?: string;
  fontSize?: Size;
  fontWeight?: CSSProperties['fontWeight'];
  titleLevel?: 1 | 2 | 3 | 4 | 5;
}>;
export const MyPopconfirm: Wrapper<PopconfirmProps>;
export const MySegmented: Wrapper<SegmentedProps>;
export const MySegmentedFormItem: Wrapper<
  Omit<FormItemProps, 'children'> &
    Pick<SegmentedProps, 'block' | 'options' | 'disabled' | 'onChange'>
>;
export const MySpace: Wrapper<
  SpaceProps & {
    fullWidth?: boolean;
    spaceBetween?: boolean;
    onClick?: MouseEventHandler;
  }
>;
export const MySpaceColumn: Wrapper<SpaceProps & { fullWidth?: boolean }>;
export const MyStatistic: Wrapper<
  StatisticProps &
    Pick<CSSProperties, 'color' | 'fontSize' | 'fontWeight' | 'textAlign'>
>;
export const MyStatisticBold: typeof MyStatistic;
type SwitchField = Field &
  Omit<SwitchProps, 'name'> & {
    tooltipTitle?: FormItemProps['tooltip'];
  };
export const MySwitch: Wrapper<SwitchProps>;
export const MySwitchFormItem: Wrapper<SwitchField>;
export const MySwitchFormItemNumVal: Wrapper<
  SwitchField & { checkedValue?: number; uncheckedValue?: number }
>;
export const MySteps: Wrapper<StepsProps>;
export const MyTabs: Wrapper<TabsProps>;
export const MyTabsCard: Wrapper<TabsProps>;
export const MyTag: Wrapper<TagProps & Label>;
export const MyText: Wrapper<
  TextProps &
    Pick<CSSProperties, 'fontSize' | 'fontWeight'> &
    Pick<ComponentProps<typeof Typography.Title>, 'level'>
>;
export const MyTextBold: typeof MyText;
export const MyTextSecondary: typeof MyText;
export const MyTextTitle: Wrapper<ComponentProps<typeof Typography.Title>>;
export const MyTooltip: Wrapper<
  TooltipProps & {
    withLinkCursor?: boolean;
    onClick?: MouseEventHandler;
  }
>;
export const NumberWithBg: Wrapper<{
  number?: ReactNode;
  color?: string;
  bgColor?: string;
}>;
export const NumberWithBgAndTitle: Wrapper<{
  number?: ReactNode;
  title?: ReactNode;
  bgColor?: string;
  numbColor?: string;
  titleColor?: string;
  gap?: FlexProps['gap'];
}>;
export const PercentInput: RefWrapper<InputNumberProps, InputRef>;
export const SelectTheme: Wrapper<
  MySelectProps & {
    lightValue?: string;
    darkValue?: string;
    systemValue?: string;
  }
>;

export const uiTheme: ThemeConfig;
export const uiFormConfig: NonNullable<ConfigProviderProps['form']>;
export const UtilArray: { EMPTY_ARRAY: never[] };
export const UtilObject: {
  EMPTY_OBJECT: Record<string, never>;
  isEmpty(value?: unknown): boolean;
  isObject(value: unknown): value is Record<string, unknown>;
  deepClone<T>(value: T): T;
  deepMerge<T, U>(target: T, source: U): T & U;
};
export const UtilGeneral: {
  TabTitle(title: string): void;
  preventDefault(event?: { preventDefault(): void }): void;
  stopPropagation(event?: { stopPropagation(): void }): void;
};
export const NotificationProvider: Wrapper<Children>;
export const UtilNotify: Record<
  'success' | 'info' | 'error' | 'warning',
  (message: ReactNode, description?: ReactNode) => void
>;
export function parseServerError(
  message?: string | null,
  translate?: (message: string) => string
): string;
export function createServerErrorParser(
  translate?: (message: string) => string
): typeof parseServerError;
