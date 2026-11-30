# Antd Components

## Stack

This repository publishes `my-ui-lib-ubicross`, a reusable React component library built on Ant Design. Use plain JavaScript and JSX. Preserve compatibility with the peer dependency ranges in `package.json`, including React 18+ and Ant Design 5+.

## Core rules

1. Use Ant Design primitives directly when implementing a wrapper. When composing higher-level components, reuse existing library wrappers and Ant Design props where they fit. Keep raw HTML structural when a library component covers the interaction.
2. Keep wrappers thin. Destructure configurable props, supply sensible defaults, and forward unhandled props as `...otherProps` to the underlying component when appropriate. Preserve existing prop behavior, defaults, and event signatures.
3. Keep files focused. Prefer one component per file with a default export, and group related components in their existing folders under `src/components/`. Put reusable hooks in `src/hooks/` and reusable helpers in `src/utils/`.
4. Keep components reusable across apps. Accept consumer-specific copy, callbacks, and configuration through props when needed. Use the existing integration patterns for components that depend on routing or translation.
5. Keep styling minimal and responsive. Reuse component props, layout wrappers, `gap`, and existing styles before adding markup or CSS. Use snake_case for new CSS class names.
6. Check `src/theme/uiTheme.js` and `src/theme/uiFormConfig.jsx` first for shared theme and form behavior. Use Ant Design tokens from `theme.useToken()` for theme-dependent colors and sizing. Let consuming apps choose their palette. Put reusable static styles in `src/styles/App.css` and reserve inline styles for values derived from props, state, or theme tokens.
7. Follow nearby code for import and prop ordering. Use blank lines to separate hook groups and early returns where helpful. Expand long JSX props across lines and use named handlers for multi-step events. Keep code self-explanatory and omit code comments.

## Public API

- Add public components to `src/components/index.js` and public helpers or hooks to their corresponding barrel files. The package root re-exports these through `src/index.js`.
- Keep existing export names and import paths compatible. The public icon entry is `my-ui-lib-ubicross/icons`, backed by `src/icons.js`. The public stylesheet is `my-ui-lib-ubicross/styles.css`, built from `src/styles/App.css`.
- Keep source changes in `src/`. The tsup build generates the CommonJS and ES module bundles and copies the stylesheet to `dist/`.

## Workflow

1. Read similar files first and make the smallest safe change that follows existing patterns.
2. Format edited files with the Prettier configuration in `.vscode/.prettierrc.json`. When invoking Prettier from the repository root, pass that config explicitly and target only edited files.
3. For code changes, run `npm run build` and verify that changed imports and public exports resolve. When removing a component, style, or asset, check remaining references and clean up any imports or exports made obsolete by the change.
4. Summarize what changed, what was verified, and anything still unverified.

## Publishing

1. Before every publish, including retries, check the current npm release with `npm view my-ui-lib-ubicross dist-tags.latest`. Use that published version as the baseline and increment its patch number by one (for example, `1.1.6` becomes `1.1.7`).
2. Before publishing, set the same release version in `package.json` and `package-lock.json`. Add a dated entry for that version to `CHANGELOG.md` and update `README.md` so its current release heading and usage examples reflect the release.
3. Run `npm run build` and `npm pack --dry-run` to verify the version and package contents. After publishing, check the npm `latest` tag again to confirm the release is live.
