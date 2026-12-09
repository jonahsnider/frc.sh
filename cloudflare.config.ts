import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'frc-sh',
		compatibilityDate: '2026-01-10',
		domains: ['frc.sh'],
		workersDev: false,
		previewUrls: false,
		assets: {
			htmlHandling: 'drop-trailing-slash',
			notFoundHandling: '404-page',
		},
	},
});
