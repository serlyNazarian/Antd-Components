# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.16] - 2026-12-08

### Fixed

- Centered the Back chevron beside the title in `MyPageHeader`, including when the title wraps on narrow screens.
- Rendered the `EditPageFormCard` title through `MyText` at 18 px regular weight while retaining heading semantics.

## [1.1.15] - 2026-12-07

### Changed

- Updated `EditPageFormCard` to use the shared 40 px minimum-height `MyPageHeader`, with wrapping titles and actions, a custom header slot, and a padded Back chevron.

## [1.1.14] - 2026-12-07

### Added

- Exported `MyDatePickerRange`, a controlled responsive date range picker, with TypeScript declarations.

### Changed

- Extended `EditPageFormCard` with configurable headings, a loading skeleton, card and form props, and opt-in back, cancel, and submit actions.

## [1.1.13] - 2026-12-07

### Added

- Exported `OutsideLayout` for standalone pages.
- Exported the server-render-safe `useWindowSize` hook from the package root.
- Added TypeScript declarations for the root and icons entry points.
- Added a custom table footer renderer with access to pagination and result counts.
- Added controlled drawer visibility and options to omit the trigger and form actions.

### Fixed

- Reduced the gap below labels in large vertical forms.
- Fixed render crashes in `InputEmailFormItem`, `MyDividerOr`, `MyLinkConfirm`, `MySegmentedFormItem`, `MyTable`, `NumberWithBg`, and `NumberWithBgAndTitle`.
- Corrected zero-based pagination defaults, visible counts, and page-size callback arguments.
- Routed autocomplete to email and password inputs and added customizable messages, fallback copy, and additional validation rules.
- Updated `MySelect` and `MySelectFormItem` to use Ant Design 6.7's `suffix` API.

### Changed

- The package now requires Ant Design 6.7 or newer.
- Text, password, number, switch, checkbox, and color picker wrappers forward supported input props to their underlying controls.

### Removed

- Removed the `MyDefaultPageHeader` export and deleted the unused `MyDefaultPageLayout` and `MyDefaultPageWrapper` components.

## [1.1.12] - 2026-12-01

### Added

- Exported `MyPopconfirm` and `MyLinkConfirm` and added a public component catalog.

### Changed

- Updated shared form labels, field margins, and control sizing to match Ordersbook.
- Updated confirmation wrappers to support separate click and confirmation callbacks.
- Simplified card, input, and typography wrappers and adopted Ant Design's `strong` prop for emphasis.

### Removed

- Removed the `MyDefaultDropdownButton` export and deleted the unused CAPTCHA and form date picker wrappers.

## [1.1.11] - 2026-12-01

### Changed

- Tightened form spacing with a 24 px label height and 4 px of bottom padding beneath vertical labels in the shared theme.

## [1.1.10] - 2026-12-01

### Changed

- Set Ant Design form label height to 32 px in the shared theme and restored the default vertical label padding.

## [1.1.9] - 2026-12-01

### Changed

- Reduced vertical form label bottom padding to 4 px in the shared Ant Design theme.

## [1.1.8] - 2026-12-01

### Fixed

- Fixed `InputPasswordFormItem` rendering by removing its undefined `prefix` reference.

### Removed

- Removed the `className` and `classNameInput` props from `InputPasswordFormItem`.

## [1.0.6] - 2026-05-13

### Added

- Added notification utility support with `UtilNotify` and `NotificationProvider`.
- Added server error parsing helpers `parseServerError` and `createServerErrorParser`.
- Added and exported `MyFlexCenter`.
- Expanded root component barrel exports in `src/components/index.js` for broader one-place imports.

### Changed

- Updated `MyButtonCopy` to use `UtilNotify` and show success/error feedback on copy.
- Refactored `SelectTheme` to be app-agnostic with default `light`, `dark`, and `system` values.
- Updated `MyDataEmpty` to use `MyFlexCenter`.
- Updated utility barrel exports in `src/utils/index.js` to include notify and error handler utilities.
- Fixed `useWindowSize` imports across components to point to `src/hooks/UseWindowSize`.
- Replaced custom SVG icons with Ant Design icon components for full portability:
  - SVGArrow → `ArrowRightOutlined`, `DownOutlined`, `LeftOutlined`, `RightOutlined`
  - SVGMenu → `MenuOutlined`
  - SVGEmail → `MailOutlined`
  - SVGLock → `LockOutlined`
  - SVGSearchIcon → `SearchOutlined`
  - SVGFilterOutlined → `FilterOutlined`
  - SVGTableSortIcon → `SortAscendingOutlined`
- Removed all project-specific color/theme file dependencies (Color.module.scss, useMyTheme hook).
- Updated `MyPageHeader`, `MyProgressBar`, `MyDropDown`, `MyMonthPicker`, `MyDrawerFilter`, `MySearchInput`, `InputEmailFormItem`, and `InputPasswordConfirmFormItem` to use Ant Design theme tokens.

### Removed

- Removed `MyCollapse` component (`src/components/myCollapse/MyCollapse.jsx`).
- Removed all imports of local app theme hooks and color modules.

## [1.0.0] - 2026-04-02

### Added

- Initial release of Antd Components library
- Button components (MyButton, MyButtonMain, MyButtonSecondary, MyButtonDanger, etc.)
- Layout components (MyDefaultPageLayout, MyDefaultPageHeader, MyFlex, MyFlexVertical, MySpace)
- Form components (MyCheckBox, MySelect, MyColorPicker, MyDatePicker, MyModal, etc.)
- Data display components (MyTable, MyTableInfinity, MyPagination, MyTag, MyStatistic)
- Icon components (MyIcon, MyIconRound, SVGPlusBtn)
- Utility components (MyAlert, MyDrawer, MyTooltip, MyDivider, etc.)
- Custom hooks (UseWindowSize)
- Utility functions (UtilArray, UtilGeneral, UtilObject, UtilString)
- Tree-shakeable bundle with ESM and CommonJS exports

[1.0.0]: https://github.com/serlyNazarian/Antd-Components/releases/tag/v1.0.0
[1.0.6]: https://github.com/serlyNazarian/Antd-Components/releases/tag/v1.0.6
