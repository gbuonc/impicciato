import { defineConfig } from 'vite';

export default defineConfig({
  appType: 'spa',
  oxc: {
    jsx: {
      runtime: 'classic',
      pragma: 'React.createElement',
      pragmaFrag: 'React.Fragment'
    }
  },
  server: {
    port: 3000
  },
  preview: {
    port: 3000
  },
  build: {
    outDir: 'build',
    emptyOutDir: true,
    assetsInlineLimit: 4096
  }
});
