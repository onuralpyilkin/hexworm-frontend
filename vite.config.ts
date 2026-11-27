import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

/**
 * GitHub Pages project sites are served from `https://<user>.github.io/<repo>/`,
 * so the site needs to know its sub-path. Pass it at build time:
 *
 *   BASE_PATH=/hexworm-frontend npm run build
 *
 * Locally the base defaults to `''` (served from the domain root).
 */
function resolveBasePath(value: string | undefined): '' | `/${string}` {
	const candidate = (value ?? '').trim().replace(/\/+$/, '');

	if (candidate === '' || candidate === '/') {
		return '';
	}

	return (candidate.startsWith('/') ? candidate : `/${candidate}`) as `/${string}`;
}

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			// NOTE: SvelteKit 3 no longer reads `svelte.config.js` — all kit options
			// (including the adapter) live here, in the `sveltekit()` Vite plugin.
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: undefined,
				precompress: false,
				strict: true
			}),
			paths: {
				base: resolveBasePath(process.env.BASE_PATH)
			},
			compilerOptions: {
				// Force runes mode for the project, except for libraries.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			}
		})
	],
	server: {
		host: true,
		port: 5173
	},
	preview: {
		host: true,
		port: 4173
	}
});
