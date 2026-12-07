# Component catalog

Use this reference to choose components from `my-ui-lib-ubicross` in another React project. The catalog reflects the public exports in v1.1.13. Import the names below directly from the package root.

## Getting started

```bash
npm install my-ui-lib-ubicross@1.1.13
```

The package declares React 18+, Ant Design 5+, React Router DOM 6, and `react-i18next` 11+ as peer dependencies. Import the shared stylesheet once in your app entry point. Icons come from the separate `my-ui-lib-ubicross/icons` entry, which re-exports Lucide.

```jsx
import { MyButton, MyCard } from 'my-ui-lib-ubicross';
import { Plus } from 'my-ui-lib-ubicross/icons';
import 'my-ui-lib-ubicross/styles.css';

export default function ProjectsCard({ onAdd }) {
  return (
    <MyCard title="Projects">
      <MyButton type="primary" icon={<Plus size={16} />} onClick={onAdd}>
        Add project
      </MyButton>
    </MyCard>
  );
}
```

## Buttons and navigation

| Exports | Use for |
| --- | --- |
| `MyButton` | General-purpose button. |
| `MyButtonMain`, `MyButtonSecondary`, `MyButtonFilled` | Primary, secondary, and filled button presets. |
| `MyButtonDanger`, `MyButtonDelete` | Destructive actions and delete buttons. |
| `MyButtonConfirm`, `MyButtonConfirmDelete`, `MyButtonRoundConfirmDelete` | Confirmation before an action, including delete variants. |
| `MyButtonLink`, `MyButtonText`, `MyButtonRound` | Link-styled, text-styled, and circular buttons. |
| `MyButtonPageHeader`, `MyButtonCopy` | Page-header submit action and clipboard copy button. |
| `MyDropDown` | Dropdown menus. |
| `MyLink`, `MyLinkA` | React Router navigation with `path`, or a plain anchor with `href`, respectively. Both take `label`. |
| `MyLinkConfirm` | Link-style button that runs an action on confirmation. Pass the action as `onConfirm`. |
| `MyTabs`, `MyTabsCard`, `MySteps` | Standard tabs, card-style tabs, and step indicators. |

## Forms and inputs

| Exports | Use for |
| --- | --- |
| `FormApp`, `FormItem` | Ant Design form and field wrappers. |
| `EditPageFormCard` | Form card with a preset “Edit Page” heading. |
| `InputText`, `MySearchInput` | Standalone text and search inputs. |
| `InputTextFormItem`, `InputTextAreaFormItem`, `InputNumberFormItem` | Single-line, multiline, and numeric fields. |
| `InputEmailFormItem`, `InputPasswordFormItem`, `InputPasswordConfirmFormItem` | Email, password, and password confirmation fields. |
| `MyOtpInput`, `InputOtpFormItem` | Standalone and form-bound one-time code inputs. |
| `MyCheckBox`, `CheckBoxFormItem` | Standalone and form-bound checkboxes. |
| `MySelect`, `MySelectFormItem` | Standalone and form-bound select controls. |
| `MySegmented`, `MySegmentedFormItem` | Standalone and form-bound segmented controls. |
| `MySwitch`, `MySwitchFormItem`, `MySwitchFormItemNumVal` | Standalone switch, boolean form switch, and form switch with configurable checked and unchecked values (defaults `1` and `2`). |
| `MyColorPicker`, `PercentInput` | Color and percentage fields for forms. |
| `SelectTheme` | Light, dark, and system theme selection. Apply the selected theme in your app. |

Place form-bound controls inside `FormApp` or Ant Design's `Form` and pass a field `name`. For example, `<InputTextFormItem name="projectName" label="Project name" required />`.

## Layout and typography

| Exports | Use for |
| --- | --- |
| `MyPageHeader` | Page headings. |
| `OutsideLayout` | Layout for standalone pages such as sign-in. Pass page content as children and use `isCenter` to center it within the available content area. Children that suspend render nothing until ready. |
| `MyCard`, `MyCardTransparent` | Cards with standard and transparent styling. |
| `Div`, `MyFlex`, `MyFlexCenter`, `MyFlexVertical` | Layout containers for alignment and stacking. |
| `MySpace`, `MySpaceColumn` | Spacing between elements, including a vertical preset. |
| `MyDivider`, `MyDividerSmall`, `MyDividerOr` | Standard, compact, and translated “or” dividers. |
| `MyText`, `MyTextBold`, `MyTextSecondary`, `MyTextTitle` | Standard, bold, secondary, and title text. |

```jsx
import { OutsideLayout } from 'my-ui-lib-ubicross';

export default function SignInPage({ children }) {
  return <OutsideLayout isCenter>{children}</OutsideLayout>;
}
```

## Data display and feedback

| Exports | Use for |
| --- | --- |
| `MyTable`, `MyDefaultSortArrows`, `MyPagination` | Tables, table sort indicators, and pagination controls. |
| `MyList`, `MyDataEmpty` | Lists and empty states. |
| `MyBadge`, `MyTag` | Badges and tags for counts, labels, or status. |
| `MyStatistic`, `MyStatisticBold`, `NumberWithBg`, `NumberWithBgAndTitle` | Metrics and highlighted numbers, with a title variant. |
| `MyImage`, `CopyableTextBg` | Image display and copyable text with a background. |
| `MyIcon`, `MyLucideIcon` | Icon wrappers. Pass an element to `MyIcon` (`icon={<Plus />}`) or a component to `MyLucideIcon` (`icon={Plus}`). |
| `MyAlert`, `MyTooltip` | Inline feedback and contextual tooltips. |
| `LoadingIconApp`, `LoadingIconAppAbsolute`, `LoadingIconAppCenter` | Standard, absolutely positioned, and centered loading indicators. |

## Dialogs and drawers

| Exports | Use for |
| --- | --- |
| `MyModal`, `MyModalFooter` | Dialogs and reusable dialog footer actions. |
| `MyPopconfirm` | Confirmation popup around a trigger, with translated default labels. |
| `MyDrawer`, `MyDrawerButtons`, `MyDrawerFilter` | Slide-out panels, drawer actions, and a filter panel with a trigger button. |

## App integration

- Render `MyLink` inside a React Router provider such as `BrowserRouter`.
- Configure `react-i18next` and supply the relevant `WORD_*` translation keys when using translated controls. These include confirmation buttons, drawer and modal actions, form validation, `MySearchInput`, `MyDividerOr`, and `SelectTheme`.
- Wrap the app in `NotificationProvider` to display notifications from `UtilNotify`, including feedback from `MyButtonCopy`.
- Pass `uiTheme` and `uiFormConfig` to Ant Design's `ConfigProvider` through the `theme` and `form` props to use the shared theme and required-label styling.
- Import `UtilArray`, `UtilObject`, `UtilGeneral`, `parseServerError`, and `createServerErrorParser` from the package root as needed.

The [component export list](src/components/index.js) is the source of truth for imports. For each component's props and defaults, open its implementation under [`src/components`](src/components).

## Form validation and autocomplete

Pass `autoComplete="email"`, `autoComplete="current-password"`, or `autoComplete="new-password"` to set the attribute on the input. Use `validateComplexity={false}` on `InputPasswordFormItem` for sign-in and current-password fields. Required validation still applies unless `required={false}`.

All three fields accept `requiredMessage` and an array of additional Ant Design `rules`. Use `invalidEmailMessage` on the email field, `complexityMessage` on the password field, and `mismatchMessage` on the confirmation field. The built-in checks run alongside additional rules and use English fallbacks when translations are missing. The confirmation field compares against the field named `password`.

```jsx
<InputEmailFormItem
  name="email"
  label="Work email"
  autoComplete="email"
  invalidEmailMessage="Enter a valid work email address."
  rules={[{ pattern: /@example\.com$/i, message: 'Use your example.com address.' }]}
/>
<InputPasswordFormItem
  name="password"
  label="Password"
  autoComplete="current-password"
  validateComplexity={false}
/>
```

## Select suffix

Pass `suffix={<Icon />}` to `MySelect` or `MySelectFormItem` to customize the trailing icon. Pass `suffix={null}` to hide it. The library requires Ant Design 6.7 or newer.

## Table footer and pagination

`MyPagination` uses zero-based `current` and defaults to page `0`. Both `onChange(page, pageSize)` and `onShowSizeChange(page, pageSize)` are optional and receive zero-based page indexes. The count shows the last visible row followed by the total, such as `100 / 120`. A zero-result pager displays `0 / 0` when visible.

`MyTable` also uses zero-based pages and calls `onChangePage(page, pageSize)`. By default it renders its pager in the footer. A truthy `footer` replaces the pager, and `noFooter` hides the entire footer. Use `renderFooter` to arrange pagination alongside a custom count or page-size control. It takes precedence over `footer` and receives `{ rows, total, shown, page, pageSize, pagination }`. Set `showSizeChanger={false}` when you supply your own size control.

```jsx
<MyTable
  columns={columns}
  dataSource={rows}
  total={total}
  page={page}
  pageSize={pageSize}
  onChangePage={setPage}
  showSizeChanger={false}
  renderFooter={({ shown, total, pagination }) => (
    <MyFlex wrap gap={8} align="center" justify="space-between">
      <MyText>{shown} / {total}</MyText>
      <MyFlex wrap gap={8} align="center">
        {pagination}
        <MySelect
          aria-label="Rows per page"
          value={pageSize}
          options={pageSizeOptions}
          onChange={changePageSize}
        />
      </MyFlex>
    </MyFlex>
  )}
/>
```

## Controlled drawers

`MyDrawer` manages its own visibility by default and renders a trigger plus Cancel and Apply actions. Supply `open` and `onOpenChange` to manage visibility from a parent. The trigger, drawer close control, form actions, and the ref methods `showDrawer()` and `closeDrawer()` can request visibility changes. The Drawer close control also calls the supplied Ant Design `onClose` handler.

Use `showTrigger={false}` for an external trigger and `showFormActions={false}` to hide Cancel and Apply. Pass `extra` for custom header actions. The drawer renders inline by default. Pass `getContainer` to choose another mount target.

## Viewport hook and TypeScript

Import `useWindowSize` from `my-ui-lib-ubicross`. It returns `width`, `height`, `devicePixelRatio`, and responsive flags. It initially reports a zero-sized viewport and a pixel ratio of one, then measures on mount and on resize. The width thresholds are 300 for watch, 768 for mobile, 1024 for tablet, 1440 for laptop, and 1920 for desktop. Wider viewports are big screens. `isSmallScreen` includes mobile and tablet.

The root and `my-ui-lib-ubicross/icons` ship TypeScript declarations. Import components and icons directly for prop autocomplete and type checking.
