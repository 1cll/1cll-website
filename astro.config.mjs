import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.1cll.com',
  output: 'static',
  // 要素の間の空白を Astro 6 までと同じ扱いにする（7 の既定では、インライン要素の間の空白が消える）
  compressHTML: true,
  build: {
    assets: 'assets'
  }
});
