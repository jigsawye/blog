import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { z } from 'zod';
import { i18n } from '../lib/i18n';
import { messages } from '../lib/messages';
import { experiences } from '../lib/experience';
import { zawa } from '../lib/projects';

const metadataSchema = z.object({
  status: z.number(),
  headers: z.record(z.string(), z.unknown()),
});

const directory = '.next/server/app/og';
const files = await readdir(directory, { recursive: true });
const images = files.filter((file) => file.endsWith('.meta'));

assert(images.length > 0, 'Build the application before you check OG images.');
assert(
  images.some((file) => file.endsWith('image.webp.meta')),
  'Blog OG images are missing.',
);

for (const image of images) {
  const filename = path.join(directory, image);
  const metadata = metadataSchema.parse(JSON.parse(await readFile(filename, 'utf8')));
  assert.equal(metadata.status, 200, `${image}: expected HTTP 200`);
  assert.equal(metadata.headers['content-type'], 'image/webp', `${image}: expected WebP`);

  const body = await readFile(filename.replace(/\.meta$/, '.body'));
  assert.equal(body.toString('ascii', 0, 4), 'RIFF', `${image}: invalid RIFF header`);
  assert.equal(body.toString('ascii', 8, 12), 'WEBP', `${image}: invalid WebP header`);
}

console.info(`Checked ${images.length} OG images.`);

const contentFiles = await readdir('content/blog');
const articles = contentFiles.filter((file) => file.endsWith('.mdx') && !file.endsWith('.en.mdx'));
for (const locale of i18n.languages) {
  const root = path.join('.next/server/app', locale);
  const home = await readFile(`${root}.html`, 'utf8');
  assert(home.includes(`lang="${locale}"`), `${locale}: incorrect HTML language`);
  assert(home.includes(messages.en.greeting), `${locale}: missing English home content`);
  const about = await readFile(path.join(root, 'about.html'), 'utf8');
  // The About heading stays in English. The details of each job follow the language.
  assert(about.includes(messages.en.aboutHeading), `${locale}: missing English About content`);
  for (const experience of experiences[locale]) {
    assert(about.includes(experience.period), `${locale}: missing experience ${experience.period}`);
  }
  assert(about.includes(`lang="${locale}"`), `${locale}: incorrect About HTML language`);
  for (const [name, html] of [
    ['home', home],
    ['about', about],
  ] as const) {
    assert(html.includes(`href="${zawa.url}"`), `${locale}/${name}: missing project link`);
  }
  const [highlight] = zawa.details[locale].highlights;
  const projects = await readFile(path.join(root, 'projects.html'), 'utf8');
  assert(
    highlight !== undefined && projects.includes(highlight),
    `${locale}: missing project content`,
  );
  const archive = await readFile(path.join(root, 'blog.html'), 'utf8');
  assert(
    archive.includes(messages[locale].blogDescription),
    `${locale}: missing Archive description`,
  );
  for (const article of articles) {
    const slug = article.replace(/\.mdx$/, '');
    const html = await readFile(path.join(root, 'blog', `${slug}.html`), 'utf8');
    assert(
      html.toLowerCase().includes('hreflang="en"'),
      `${locale}/${slug}: missing English alternate`,
    );
    assert(
      html.toLowerCase().includes('hreflang="zh-tw"'),
      `${locale}/${slug}: missing Chinese alternate`,
    );
    assert(
      html.includes(`/og/${locale}/${slug}/image.webp`),
      `${locale}/${slug}: incorrect OG image`,
    );
  }
}
console.info(
  `Checked both language versions of the home page, About page, and ${articles.length} articles.`,
);
