import { createServer } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../apps/web');

console.log({
	cwd: process.cwd(),
	root
});

const server = await createServer({
	root
});

await server.listen();
server.printUrls();
