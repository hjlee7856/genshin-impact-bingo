import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

export default withBundleAnalyzer({
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  compiler: {
    // eslint-disable-next-line no-process-env
    removeConsole: process.env.NODE_ENV === 'production',
  },
});
