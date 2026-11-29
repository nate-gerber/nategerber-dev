// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The canonical address. nategerber.dev redirects to www, so www is the real one.
	// Used for canonical links and social-preview (Open Graph) URLs.
	site: 'https://www.nategerber.dev',
});
