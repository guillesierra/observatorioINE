import { mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distRoot = path.join(projectRoot, 'dist');
const entries = ['index.html', 'styles', 'src'];

async function copyRecursive(source, target) {
  const sourceStats = await stat(source);

  if (sourceStats.isDirectory()) {
    await mkdir(target, { recursive: true });
    const children = await readdir(source);
    await Promise.all(children.map((child) => {
      return copyRecursive(path.join(source, child), path.join(target, child));
    }));
    return;
  }

  const content = await readFile(source);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content);
}

async function build() {
  await rm(distRoot, { recursive: true, force: true });
  await mkdir(distRoot, { recursive: true });

  for (const entry of entries) {
    const source = path.join(projectRoot, entry);
    const target = path.join(distRoot, entry);
    await copyRecursive(source, target);
  }

  console.log(`Build estático generado en ${distRoot}`);
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
