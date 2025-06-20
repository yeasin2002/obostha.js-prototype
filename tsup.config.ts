import { defineConfig } from 'tsup'

export default defineConfig({
  entryPoints: ['src/**/*.ts'],
  format: ['esm'],
  dts: true,
  outDir: 'dist',
  clean: true,
})
