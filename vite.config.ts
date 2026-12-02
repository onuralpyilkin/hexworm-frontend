import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

/**
 * GitHub Pages project sites are served from `https://<user>.github.io/<repo>/`,
 * so the site needs to know its sub-path. GitHub Actions passes it at build time:
 *
 *   BASE_PATH=/hexworm npm run build
 *
 * Locally (and under `vite dev`) the base stays `''` — served from the root.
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
			// NOTE: SvelteKit 3 no longer reads `svelte.config.js` — it is unsupported
			// and triggers a hard build error. All kit options (adapter, paths, etc.)
			// live here, in the `sveltekit()` Vite plugin.
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				// GitHub Pages serves this for unknown paths; the app shell routes it.
				fallback: '404.html',
				precompress: false,
				strict: true
			}),
			paths: {
				// Under `vite dev` always serve from the root. For builds, honour the
				// BASE_PATH that actions/configure-pages hands the workflow.
				base: resolveBasePath(process.argv.includes('dev') ? '' : process.env.BASE_PATH),
				// Emit absolute `{base}/...` URLs in prerendered HTML instead of
				// page-relative ones, so sub-path deployments are unambiguous.
				relative: false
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
