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
