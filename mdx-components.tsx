import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    img: ({ src, sizes, ...props }: ComponentProps<'img'>) => (
      <ImageZoom
        {...props}
        // ImageZoom takes a URL or an imported image, not a Blob.
        {...(src === undefined || src instanceof Blob ? {} : { src })}
        {...(sizes === undefined ? {} : { sizes })}
      />
    ),
    ...components,
  };
}
