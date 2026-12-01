const formControl = {
  controlHeight: 40,
  controlHeightLG: 50,
  borderRadius: 12,
  borderRadiusLG: 9,
  fontSizeLG: 14,
};

export const uiTheme = {
  token: {
    borderRadius: 8,
    borderRadiusSM: 6,
    borderRadiusLG: 12,
    controlHeight: 36,
  },
  components: {
    Button: {
      paddingInline: 16,
    },
    Divider: { marginXS: 10 },
    Input: formControl,
    InputNumber: formControl,
    Select: formControl,
    DatePicker: formControl,
    Form: {
      labelHeight: 32,
      verticalLabelHeight: 32,
      verticalLabelPadding: '0 0 8px',
      itemMarginBottom: 0,
    },
  },
};
