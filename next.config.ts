import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX({});

const config = {
  reactStrictMode: true,
  serverExternalPackages: ['@takumi-rs/image-response'],
  // app/global-not-found.tsx: the 404 page for a URL that matches no route.
  experimental: { globalNotFound: true },
};

export default withMDX(config);
