import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const liveOpsRoutes = [
  '', 'apps/', 'apps/aligna/', 'apps/clipnest/', 'apps/combina/', 'apps/melivra/',
  'apps/papira/', 'apps/quivra/', 'apps/segra/', 'apps/tagweaver/', 'apps/vaultxt/',
  'legacy/', 'media/', 'monitoring/', 'publishing/', 'sales/', 'settings/',
];

export function opsLiveMount() {
  return {
    name: 'ops-live-mount',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const lock = await readFile(new URL('./lock.html', import.meta.url));
        const root = fileURLToPath(dir);
        // Old source-collection jobs may still write encrypted snapshots in public/ops.
        // They never replace the original-domain launcher in the deployed build.
        for (const route of liveOpsRoutes) {
          const destination = join(root, 'ops', route, 'index.html');
          await mkdir(dirname(destination), { recursive: true });
          await writeFile(destination, lock);
        }
      },
    },
  };
}
