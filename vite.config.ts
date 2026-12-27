import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { sveltePreprocess } from 'svelte-preprocess';
import { defineConfig } from 'vitest/config';

const config = defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			// Consult https://github.com/sveltejs/svelte-preprocess
			// for more information about preprocessors
			preprocess: sveltePreprocess({ postcss: false }),
			adapter: adapter()
		})
	],
	test: {
		globals: true
	},
	optimizeDeps: {
		include: ['highlight.js', 'highlight.js/lib/core']
	}
});

export default config;
