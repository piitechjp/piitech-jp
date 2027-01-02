import astro from 'eslint-plugin-astro';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig([
	globalIgnores(['dist/', '.astro/', '.cloudflare/', 'test-results/', 'playwright-report/']),
	tseslint.configs.recommended,
	astro.configs.recommended
]);
