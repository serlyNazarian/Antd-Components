import { copyFile } from 'node:fs/promises';
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.js', 'src/icons.js'],
  format: ['cjs', 'esm'],
  dts: false,
  sourcemap: true,
  clean: true,
  publicDir: 'src/styles',
  async onSuccess() {
    await Promise.all([
      copyFile('src/types/index.d.ts', 'dist/index.d.ts'),
      copyFile('src/types/index.d.ts', 'dist/index.d.mts'),
      copyFile('src/types/icons.d.ts', 'dist/icons.d.ts'),
      copyFile('src/types/icons.d.ts', 'dist/icons.d.mts'),
      copyFile('src/types/styles.d.ts', 'dist/App.d.css.ts'),
    ]);
  },
  loader: {
    '.js': 'jsx',
  },
  esbuildOptions(options) {
    options.jsx = 'automatic';
  },
});
