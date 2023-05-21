import { defineConfig } from 'astro/config';

import { FileSystemIconLoader } from 'unplugin-icons/loaders';
import Icons from 'unplugin-icons/vite';

import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://jabodent.com",
  experimental: {
    assets: true
  },
  image: {
    service: { 
      entrypoint: "astro/assets/services/sharp"
    }
  },
  integrations: [
    // @ts-ignore
    mdx({ gfm: true, }),
    solid(), 
    sitemap(), 
    tailwind({
      config: { applyBaseStyles: false }
    }), 
  ],
  vite: {
    plugins: [
      Icons({
        customCollections: {
          'local': FileSystemIconLoader("./src/icons")
        },
        autoInstall: true,
        compiler: 'solid'
      })
    ]
  }
});