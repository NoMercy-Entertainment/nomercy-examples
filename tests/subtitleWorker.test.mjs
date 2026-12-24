import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

import { copySubtitleWorker, served } from '../workers/subtitles/vite-plugin.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const { dependencies } = JSON.parse(read('package.json'));

const WORKER_FILES = [
	'renderer.js',
	'nomercy-libass-worker.js',
	'nomercy-libass-worker.wasm',
	'nomercy-libass-worker.data',
	'default.ttf',
];

test('the site serves every worker file, at the address the demo page uses', () => {
	copySubtitleWorker();

	assert.deepEqual(WORKER_FILES.filter((file) => !existsSync(new URL(file, served))), []);
	assert.match(read('public/wiki/examples/anime-subs.html'), /workerUrl: '\/js\/libass\/renderer\.js'/u);
});

test('the demo pages load the video player version the site is built with', () => {
	const wanted = dependencies['@nomercy-entertainment/nomercy-video-player'].replace(/^\^/u, '');
	const pages = read('public/wiki/examples/player.js') + read('public/wiki/examples/anime-subs.html');
	const loaded = [...pages.matchAll(/nomercy-video-player@([\d.]+)/gu)].map((match) => match[1]);

	assert.deepEqual([...new Set(loaded)], [wanted]);
});
