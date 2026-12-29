import { defineConfig } from 'vite';
import mdx from '@mdx-js/rollup'
import { storySource } from '@react-foundry/docs-components/vite';
import html from '@react-foundry/vite-html-react';
import { reactRouter } from '@react-router/dev/vite';
import reactDocgenTypescript from '@joshwooding/vite-plugin-react-docgen-typescript';

const docgen = {
  ...reactDocgenTypescript({
    compilerOptions: {},
    include: [
      '../../components/*/src/**/*.ts*'
    ]
  }),
  // These shut the plugin down for good when a build ends, but React Router uses
  // the same instance to build the client and then the server.
  buildEnd: undefined,
  closeBundle: undefined
};

export default defineConfig({
  build: {
    minify: false // Needed to get proper JSX snippets (only useful for docs)
  },
  css: {
    lightningcss: {
      errorRecovery: true // Required until govuk-frontend removes the '@media zero' hack
    }
  },
  plugins: [
    docgen,
    html(),
    mdx(),
    reactRouter(),
    storySource()
  ],
  resolve: {
    alias: {
      '@not-govuk/sass-base': '@not-govuk/sass-base/vite', // Vite resolves url() differently from Turbo/webpack
      '@storybook/addon-docs/blocks': '@react-foundry/docs-components'
    }
  },
  ssr: {
    noExternal: [
      /\.mdx$/,
      'react-is' // This can be removed if/when Formik is removed
    ]
  }
});
