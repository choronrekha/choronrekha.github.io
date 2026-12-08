// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages organization site: repo choronrekha/choronrekha.github.io, served at the root.
export default defineConfig({
  site: 'https://choronrekha.github.io',
  trailingSlash: 'ignore',
});
