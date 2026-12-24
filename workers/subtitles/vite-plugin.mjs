// The demo pages under public/ are not bundled, so they need the subtitle worker files at a fixed address.
import { cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../../', import.meta.url);
const packaged = new URL('node_modules/@nomercy-entertainment/nomercy-libass/dist/worker/', root);

export const served = new URL('public/js/libass/', root);

export function copySubtitleWorker() {
	cpSync(fileURLToPath(packaged), fileURLToPath(served), { recursive: true });
}

export function subtitleWorker() {
	return {
		name: 'subtitle-worker',
		// Runs before Vite reads public/, in dev and in a build.
		config() { copySubtitleWorker(); },
	};
}
