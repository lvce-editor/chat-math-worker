import { defineConfig } from 'eslint/config'
import * as config from '@lvce-editor/eslint-config'
import * as tsconfig from '@lvce-editor/eslint-plugin-tsconfig'

export default defineConfig([
  ...config.default,
  ...config.recommendedVirtualDom,
  ...config.recommendedActions,
  ...tsconfig.default,
  ...config.recommendedRegex,
  {
    rules: {
      'tsconfig/dont-skip-lib-check': 'off',
    },
  },
  {
    files: ['packages/chat-math-worker/src/parts/ParseHtml/ParseHtml.ts', 'packages/chat-math-worker/test/ParseHtmlToVirtualDomParts.test.ts'],
    rules: {
      'virtual-dom/no-object-attribute-values': 'off',
    },
  },
  {
    files: ['packages/chat-math-worker/test/ParseHtmlToVirtualDom.test.ts'],
    rules: {
      'virtual-dom/secure-links': 'off',
    },
  },
  {
    // The TestApi type from @lvce-editor/test-worker is not deeply readonly.
    files: ['packages/e2e/src/**/*.ts'],
    rules: {
      '@typescript-eslint/prefer-readonly-parameter-types': 'off',
    },
  },
  {
    // Advisories are published independently of commits, so the bundled dependency audit needs a schedule.
    files: ['.github/workflows/audit.yml'],
    rules: {
      'github-actions/on': 'off',
    },
  },
  {
    // @lvce-editor/test-with-playwright-worker 16.2.0 pins @playwright/test 1.59.1; the override keeps the 1.64.1 needed for Node 26.
    files: ['package.json'],
    rules: {
      'eslint-config/no-overrides': 'off',
    },
  },
])
