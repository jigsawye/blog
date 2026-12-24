import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { z } from 'zod';

const cli = process.env.ORCA_CLI_COMMAND ?? (process.platform === 'linux' ? 'orca-ide' : 'orca');
const origin = process.env.SITE_URL ?? 'http://localhost:3000';

const responseSchema = z.object({
  ok: z.boolean(),
  error: z.unknown().optional(),
  result: z.unknown().optional(),
});

/** Runs a browser command and checks that its result has the expected shape. */
function browser<Result>(schema: z.ZodType<Result>, ...args: string[]): Result {
  const output = execFileSync(cli, [...args, '--json'], { encoding: 'utf8' });
  const response = responseSchema.parse(JSON.parse(output));
  assert(response.ok, JSON.stringify(response.error));
  return schema.parse(response.result);
}

const snapshotSchema = z.object({
  refs: z.record(z.string(), z.object({ name: z.string(), role: z.string() })),
});

const { browserPageId: page } = browser(
  z.object({ browserPageId: z.string() }),
  'tab',
  'create',
  '--url',
  `${origin}/zh-TW/projects?check=theme#projects-heading`,
);

function click(name: string) {
  const snapshot = browser(snapshotSchema, 'snapshot', '--page', page);
  const entry = Object.entries(snapshot.refs).find(
    ([, value]) => value.role === 'button' && value.name === name,
  );
  assert(entry, `Missing button: ${name}`);
  browser(z.unknown(), 'click', '--page', page, '--element', `@${entry[0]}`);
}

// The crescent header has one button that switches to the other language.
for (const [language, path, locale] of [
  ['English', '/en/projects', 'en'],
  ['繁體中文', '/projects', 'zh-TW'],
] as const) {
  click(language);
  browser(z.unknown(), 'wait', '--page', page, '--url', `${origin}${path}`);
  browser(z.unknown(), 'snapshot', '--page', page);
  const state = browser(
    z.object({ result: z.string() }),
    'eval',
    '--page',
    page,
    '--expression',
    'JSON.stringify({ path: location.pathname, search: location.search, hash: location.hash, lang: document.documentElement.lang, theme: document.documentElement.classList.contains("dark") || document.documentElement.classList.contains("light") })',
  );
  assert.deepEqual(JSON.parse(state.result), {
    path,
    search: '?check=theme',
    hash: '#projects-heading',
    lang: locale,
    theme: true,
  });
  const { entries: messages } = browser(
    z.object({ entries: z.array(z.object({ text: z.string() })) }),
    'console',
    '--page',
    page,
    '--limit',
    '100',
  );
  const errors = messages.filter((message) => message.text.includes('Encountered a script tag'));
  assert.equal(
    errors.length,
    0,
    `Language switching rendered a client script: ${errors.map((message) => message.text).join('\n')}`,
  );
}

console.info(
  'Checked both language switches, theme initialization, URL parameters, and React script warnings.',
);
