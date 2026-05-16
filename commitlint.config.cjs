module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['feat', 'fix', 'docs', 'style', 'refactor', 'test', 'chore', 'perf'],
    ],
    'scope-enum': [
      2,
      'always',
      ['app', 'server', 'docs'],
    ],
    'subject-full-stop': [2, 'never'],
    'subject-case': [2, 'never'],
  },
};
