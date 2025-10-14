import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'https://graphqlzero.almansi.me/api',
  documents: ['**/*.{ts,tsx}', 'graphql/**/*.ts', '!types/gql/**', '!node_modules/**'],
  generates: {
    'types/gql/': {
      preset: 'client',
      plugins: []
    }
  }
};

export default config;
