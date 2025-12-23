export default {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  compiler: {
    // eslint-disable-next-line no-process-env
    removeConsole: process.env.NODE_ENV === 'production',
  },
};
