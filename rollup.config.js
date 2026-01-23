import resolve from '@rollup/plugin-node-resolve';
import babel from '@rollup/plugin-babel';
import { DEFAULT_EXTENSIONS } from '@babel/core';
import typescript from '@rollup/plugin-typescript';

export default {
  input: 'src/index.tsx',
  output: {
    dir: 'dist',
    format: 'es',
    preserveModules: true,
  },
  external: ['solid-js'],
  plugins: [
    resolve(),
    typescript(),
    babel({
      babelHelpers: 'bundled',
      presets: ['solid'],
      extensions: [...DEFAULT_EXTENSIONS, '.ts', '.tsx'],
    }),
  ],
};
