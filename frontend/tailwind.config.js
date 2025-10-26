// tailwind.config.js
/** @type {import('tailwindcss').Config} */

import { skeleton } from '@skeletonlabs/tw-plugin';

module.exports = {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {},
  },
  plugins: [
    skeleton({
      themes: { preset: ['skeleton', 'modern'] },
    }),
  ],
}
