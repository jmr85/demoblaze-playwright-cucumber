// cucumber.js
module.exports = {
  default: {
    require:       ['utils/world.ts', 'tests/hooks.ts', 'step_definitions/**/*.ts'],
    requireModule: ['ts-node/register', 'tsconfig-paths/register'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
    ],
    paths: ['features/**/*.feature'],
  },

  smoke: {
    require:       ['utils/world.ts', 'tests/hooks.ts', 'step_definitions/**/*.ts'],
    requireModule: ['ts-node/register', 'tsconfig-paths/register'],
    format: [
      'progress-bar',
      'html:reports/cucumber-smoke.html',
    ],
    paths: ['features/**/*.feature'],
    tags:  '@smoke',
  },

  regression: {
    require:       ['utils/world.ts', 'tests/hooks.ts', 'step_definitions/**/*.ts'],
    requireModule: ['ts-node/register', 'tsconfig-paths/register'],
    format: [
      'progress-bar',
      'html:reports/cucumber-regression.html',
    ],
    paths: ['features/**/*.feature'],
    tags:  '@regression',
  },

  api: {
    require:       ['utils/world.ts', 'tests/hooks.ts', 'step_definitions/**/*.ts'],
    requireModule: ['ts-node/register', 'tsconfig-paths/register'],
    format: [
      'progress-bar',
      'html:reports/cucumber-api.html',
    ],
    paths: ['features/api/**/*.feature'],
    tags:  '@api',
  },
};
