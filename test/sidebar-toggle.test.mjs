import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test("le bouton appartient au groupe d'actions desktop", async () => {
  const html = await readFile('dist/index.html', 'utf8');
  const actions = html.indexOf('hidden items-center gap-2 md:flex print:hidden');
  const toggle = html.indexOf('data-sidebar-toggle');

  assert.ok(actions !== -1);
  assert.ok(toggle > actions);
});
