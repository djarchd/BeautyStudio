export default {
  plugins: {
    'postcss-nested': {},
    autoprefixer: {
      grid: 'autoplace',
    },
    cssnano: {
      preset: ['default', { discardComments: { removeAll: true } }],
    },
  },
};