import { defineConfig, envField } from 'astro/config';
import netlify from '@astrojs/netlify';

const secret = () => envField.string({ context: 'server', access: 'secret', optional: true });

// Set `site` to the live address (for example https://kingshand.co.uk) before launch.
export default defineConfig({
  trailingSlash: 'always',
  // Pages stay static; only routes with `prerender = false` run on Netlify.
  adapter: netlify({ imageCDN: false, devFeatures: false }),
  env: {
    schema: {
      MAIL_HOST: secret(),
      MAIL_PORT: secret(),
      MAIL_SECURE: secret(),
      MAIL_USERNAME: secret(),
      MAIL_PASSWORD: secret(),
      MAIL_FROM_ADDRESS: secret(),
      MAIL_FROM_NAME: secret(),
      MAIL_TO_ADDRESS: secret(),
    },
  },
});
