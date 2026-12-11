import { copyFile, rm, stat } from 'node:fs/promises';

const src = 'out/404-static.html';
const dest = 'out/404.html';

try {
  await stat(src);
  await copyFile(src, dest);
  await rm(src);
  console.log('postbuild: wrote out/404.html from 404-static.html');
} catch (err) {
  console.error('postbuild: could not write 404.html —', err.message);
  process.exitCode = 1;
}
