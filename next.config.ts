import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
};

const withMDX = createMDX({
  options: {
    // Turbopack needs plugin names as strings, not imported functions
    remarkPlugins: ['remark-gfm'],
  },
});

export default withMDX(nextConfig);
