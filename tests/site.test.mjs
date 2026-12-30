import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = file => readFileSync(join('dist', file), 'utf8');
const home = read('index.html');
const leadership = read('leadership.html');

test('Wix page discovery works without a project or credentials', () => {
  const paths = JSON.parse(read('_wix/pages.json')).map(page => page.path);
  assert.deepEqual(paths.sort(), ['/', '/leadership']);
});

test('the opt-in server config loads the official Wix adapter and integrations', async () => {
  const { default: config } = await import('../astro.wix.config.mjs');
  assert.equal(config.output, 'server');
  assert.equal(config.adapter.name, '@wix/astro-wix-hosting-adapter');
  const names = config.integrations.flat().map(integration => integration.name);
  assert.ok(names.includes('@wix/astro'));
  assert.ok(names.includes('@wix/astro/pages'));
});

test('every local page, anchor, image, script and stylesheet resolves under the build base', () => {
  const base = new URL(process.env.MPBC_BASE_PATH || '/', 'https://local.test/');
  for (const page of ['index.html', 'leadership.html', 'history.html', 'copyright.html']) {
    const html = read(page);
    const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), match => match[1]);
    assert.equal(ids.length, new Set(ids).size, 'Duplicate ID on ' + page);
    for (const [, link] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const url = new URL(link, new URL(page, base));
      if (url.origin !== base.origin) continue;
      assert.ok(url.pathname.startsWith(base.pathname), 'Incorrect base for ' + link);
      const file = url.pathname.slice(base.pathname.length) || 'index.html';
      assert.ok(existsSync(join('dist', file)), 'Missing file ' + file);
      if (url.hash) assert.ok(read(file).includes('id="' + url.hash.slice(1) + '"'), 'Missing anchor ' + link);
    }
  }
});

test('the homepage preserves the two leadership links and four ministry groups', () => {
  assert.equal(home.match(/href="leadership\.html"/g)?.length, 2);
  assert.match(home, /href="leadership\.html">Ministerial Staff<\/a>/);
  assert.equal(home.match(/<details\b/g)?.length, 4);
  assert.equal(home.match(/<small>/g)?.length, 13);
  assert.match(home, /Sundays at 10:00 AM ET/);
  assert.match(home, /design preview · signup is not connected yet/i);
  assert.doesNotMatch(home, /esm\.sh|WIX_CLIENT_SECRET|ESV_API_KEY/);
});

test('all nine local portraits remain paired with the corresponding leader', () => {
  const people = ['Kelvin Jenkins', 'Celeste Burnice-Bowden', 'Wanda Kinard', 'Argie Cowan',
    'Lillie Dobbs', 'Jacqueline Oliver', 'Andrea Purvis-Colon', 'Audrey Thompson', 'Jeanette Wilson'];
  const profiles = leadership.split('src="assets/leadership/').slice(1);
  assert.equal(profiles.length, people.length);
  for (const name of people) {
    const filename = name.toLowerCase().replace(' ', '-') + '.jpg';
    const profile = profiles.find(html => html.startsWith(filename + '"'));
    assert.ok(profile, 'Missing ' + filename);
    assert.ok(profile.replace(/<[^>]+>/g, '').includes(name), 'Incorrect portrait for ' + name);
  }
});
