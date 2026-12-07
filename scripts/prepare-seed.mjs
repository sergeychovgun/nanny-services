import { readFile, writeFile } from 'node:fs/promises';

const source = new URL('../src/db/babysitters.json', import.meta.url);
const target = new URL('../src/db/babysitters.keyed.json', import.meta.url);

const list = JSON.parse(await readFile(source, 'utf-8'));

const keyed = Object.fromEntries(
  list.map((item, index) => [
    `nanny-${String(index + 1).padStart(3, '0')}`,
    item,
  ]),
);

await writeFile(target, JSON.stringify(keyed, null, 2));
console.log(`Prepared ${list.length} babysitters: ${target.pathname}`);
