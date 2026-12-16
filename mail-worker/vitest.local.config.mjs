import { defineConfig } from 'vitest/config';
import { cloudflareTest } from '@cloudflare/vitest-plugin';

export default defineConfig({
	plugins: [cloudflareTest({ wrangler: { configPath: './test/wrangler.local.toml' } })],
	test: {
		include: ['test/order.spec.js', 'test/migration.spec.js', 'test/subdomain.spec.js'],
		testTimeout: 30000,
		hookTimeout: 30000,
	},
});
