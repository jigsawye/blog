import { getPageImage, blog } from '@/lib/source';
import { notFound } from 'next/navigation';
import { ImageResponse } from 'takumi-js/response';
import { i18n, isLocale } from '@/lib/i18n';
import { messages } from '@/lib/messages';
import { projects } from '@/lib/projects';
import { getImageResponseOptions, MetadataImage, type MetadataImageProps } from '@/lib/og/generate';

export const revalidate = false;

/** The image text for each page. Home, About and Projects are in English for both languages. */
function pageImage(
  lang: keyof typeof messages,
  page: string | undefined,
): MetadataImageProps | undefined {
  const text = messages[lang];
  switch (page) {
    case 'home':
      return { title: messages.en.greeting, description: messages.en.introduction };
    case 'about':
      return {
        eyebrow: messages.en.aboutHeading,
        title: text.about,
        description: messages.en.aboutDescription,
      };
    case 'blog':
      return { eyebrow: text.blogHeading, title: text.blog, description: text.blogDescription };
    case 'projects':
      return {
        title: text.projects,
        description: projects.map((project) => project.name).join(' · '),
      };
    default:
      return undefined;
  }
}

/** Takes the language off the front of the path. Without one, it is the default language. */
function parseSlug(slug: string[]) {
  const [first, ...rest] = slug;
  return first !== undefined && isLocale(first)
    ? { lang: first, segments: rest }
    : { lang: i18n.defaultLanguage, segments: slug };
}

export async function GET(_req: Request, { params }: RouteContext<'/og/[...slug]'>) {
  const { slug } = await params;
  const { lang, segments } = parseSlug(slug);
  const image = segments.length === 1 ? pageImage(lang, segments[0]) : undefined;
  if (image) {
    return new ImageResponse(<MetadataImage {...image} />, await getImageResponseOptions());
  }
  if (segments.at(-1) !== 'image.webp') notFound();
  const page = blog.getPage(segments.slice(0, -1), lang);

  if (!page) notFound();

  return new ImageResponse(
    <MetadataImage
      eyebrow={messages[lang].blogHeading}
      title={page.data.title}
      description={page.data.description}
    />,
    await getImageResponseOptions(),
  );
}

export function generateStaticParams() {
  return i18n.languages.flatMap((lang) => [
    { slug: [lang, 'home'] },
    { slug: [lang, 'about'] },
    { slug: [lang, 'blog'] },
    { slug: [lang, 'projects'] },
    ...blog.getPages(lang).map((page) => ({ slug: [lang, ...getPageImage(page).segments] })),
  ]);
}
