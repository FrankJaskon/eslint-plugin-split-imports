module.exports = {
  rules: {
    'split-imports': require('./lib/rules/split-imports'),
  },
  configs: {
    recommended: {
      rules: {
        'split-imports/split-imports': 'warn',
      },
    },
  },
};
