import { defineConfig } from 'astro/config';

import { FileSystemIconLoader } from 'unplugin-icons/loaders';
import Icons from 'unplugin-icons/vite';

import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";
import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  experimental: {
    assets: true
  },
  image: {
    service: "./src/services/cloudinary.ts"
  },
  integrations: [
    tailwind(), 
    solid(), 
    sitemap(), 
    // @ts-ignore
    mdx()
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