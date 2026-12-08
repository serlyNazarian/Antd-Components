# Antd Components

A custom Ant Design component library built with React

## Current release (1.1.16)

This release gives `EditPageFormCard` the shared `MyPageHeader` layout, including a 40 px minimum height, wrapping content, a padded Back chevron, and an optional custom header. See the [component catalog](COMPONENTS.md) for the full APIs.

## Installation

```bash
npm install my-ui-lib-ubicross@1.1.16
```

### Peer Dependencies

This library requires the following peer dependencies:

- `react` >= 18
- `antd` >= 6.7.0
- `react-router-dom` ^6 (optional, only if using router-dependent components)
- `react-i18next` >= 11 (optional, only if using i18n utilities)

Note: The library is fully tree-shakeable, so unused peer dependencies won't be included in your bundle.

## Features

- 🎨 Custom Ant Design components
- ⚛️ Built with React 18+
- 📦 Fully tree-shakeable
- 🚀 Optimized bundle size
- 📱 Responsive design

## Usage

```javascript
import { MyButton, MyAlert, MyCard } from 'my-ui-lib-ubicross';

function App() {
  return (
    <>
      <MyButton type="primary">Click me</MyButton>
      <MyAlert message="Success" type="success" />
      <MyCard title="My Card">Card content here</MyCard>
    </>
  );
}
```

Use the range picker with controlled state and the form card with its shared header and a submit label.

```jsx
import { useState } from 'react';
import { EditPageFormCard, MyDatePickerRange } from 'my-ui-lib-ubicross';

function DateFilter({ onSave, onBack }) {
  const [range, setRange] = useState(null);

  return (
    <EditPageFormCard
      title="Date filter"
      onBack={onBack}
      submitLabel="Save changes"
      onFinish={() => onSave(range)}
    >
      <MyDatePickerRange value={range} onChange={setRange} />
    </EditPageFormCard>
  );
}
```

## Library stylesheet

Import the library's CSS once in your app's entry file to load the shared
utility classes used by some components.

```js
import 'my-ui-lib-ubicross/styles.css';
```

## Lucide icons

Import the icons you need from `my-ui-lib-ubicross/icons`. Installing the
library also installs `lucide-react`.

```jsx
import { MyButton } from 'my-ui-lib-ubicross';
import { Plus } from 'my-ui-lib-ubicross/icons';

<MyButton type="primary" icon={<Plus size={16} aria-hidden="true" />}>
  Add item
</MyButton>;
```

## Shared theme defaults

Import `uiTheme` and pass it to your app's Ant Design `ConfigProvider`. The
preset defines corner radii, control height, and button padding. Each app can
choose its own palette and theme algorithm.

```jsx
import { ConfigProvider } from 'antd';
import { uiFormConfig, uiTheme } from 'my-ui-lib-ubicross';

function AppRoot() {
  return (
    <ConfigProvider
      form={uiFormConfig}
      theme={{
        ...uiTheme,
        token: { ...uiTheme.token, colorPrimary: '#7c3aed' },
      }}
    >
      <App />
    </ConfigProvider>
  );
}
```

`uiFormConfig` removes form label colons and places an asterisk in the active
theme's error color after each required label.

## Utility Usage Across Projects

You can import utilities directly from the package root.

```javascript
import {
  NotificationProvider,
  UtilNotify,
  parseServerError,
  createServerErrorParser,
} from 'my-ui-lib-ubicross';

function AppRoot() {
  return (
    <NotificationProvider>
      <App />
    </NotificationProvider>
  );
}

async function saveData(t) {
  try {
    // await apiCall();
    UtilNotify.success(t('WORD_SAVED_SUCCESSFULLY'));
  } catch (error) {
    const message = parseServerError(error?.message, t);
    UtilNotify.error(t('WORD_ERROR'), message);
  }
}

// Or create a reusable parser:
const parseError = createServerErrorParser(t);
const errorMsg = parseError(error?.message);
```

Notes:

- Wrap your app once with `NotificationProvider`.
- Pass your translator function (for example `t` from `react-i18next`) to `parseServerError(message, t)`.
- `MyButtonCopy` now shows success/error notifications automatically, and accepts optional props: `successMessage`, `errorMessage`.
- Use `createServerErrorParser(translate)` to build a reusable parser function that works throughout your app.

## Recent Changes (v1.0.6)

### Library Portability

- Removed all project-specific dependencies (color files, custom theme hooks).
- Components now use Ant Design theme tokens for automatic theme support.
- Fixed all import paths to ensure components work across any consuming project.

### API Additions

- Expanded root exports in `src/components/index.js` so most components are available from one import source.
- Added reusable utilities:
  - `UtilNotify` - notification service
  - `NotificationProvider` - wrapper for notification context
  - `parseServerError` - error message parser with i18n support
  - `createServerErrorParser` - factory for custom error parsers
- Refactored `SelectTheme` to be project-agnostic with fixed options:
  - Light (`light`)
  - Dark (`dark`)
  - System (`system`)

## Available Components

See the [component catalog](COMPONENTS.md) for every public component, usage examples, and app integration requirements.

`OutsideLayout` is available for standalone pages such as sign-in. See the [changelog](CHANGELOG.md) for changes to the layout exports.

## Development

### Setup

```bash
npm install
```

### Build

```bash
npm run build
```

### Watch Mode

```bash
npm run dev
```

## Publishing Updates

1. Update your components in `src/`
2. Bump the version:
   ```bash
   npm version patch  # for bug fixes
   npm version minor  # for new features
   npm version major  # for breaking changes
   ```
3. Build:
   ```bash
   npm run build
   ```
4. Publish:
   ```bash
   npm publish
   ```

## Project Structure

```
src/
├── components/
│   ├── button/
│   ├── card/
│   ├── inputForm/
│   ├── layouts/
│   ├── select/
│   └── ...
├── hooks/
├── theme/
├── utils/
├── icons.js
└── index.js
```

## Dependencies

- **React** - UI library
- **Ant Design (antd)** - Component foundation

## License

MIT

## Author

[Serly/Ubicross]

## Repository

https://github.com/serlyNazarian/Antd-Components

## Support

For issues, questions, or suggestions, please open an issue on GitHub.
