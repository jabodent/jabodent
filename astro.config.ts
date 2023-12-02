import { defineConfig } from 'astro/config';

import { FileSystemIconLoader } from 'unplugin-icons/loaders';
import Icons from 'unplugin-icons/vite';

import autoAdapter from "astro-auto-adapter";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import solid from "@astrojs/solid-js";
import mdx from "@astrojs/mdx";

import webmanifest from "astro-webmanifest";
// import orama from "@fratzinger/orama-plugin-astro";
// import orama from "@orama/plugin-astro";
import compress from "astro-compress";
import satori from "astro-satori";

// https://astro.build/config
export default defineConfig({
  site: "https://jabodent.com",
  image: {
    service: { 
      entrypoint: "astro/assets/services/sharp"
    }
  },
  output: "hybrid",
  adapter: await autoAdapter(),
  integrations: [
    mdx({ gfm: true, }),
    solid(), 
    sitemap(),
    tailwind({ 
      applyBaseStyles: false 
    }),
    satori(),
    compress(),

    webmanifest({
      name: 'Jabodent',
      icon: 'src/icons/logo.svg', // source for favicon & icons
      short_name: 'Jabodent',
      description: 'An independent marine specialist organization inspired to serve the Marine Oil and Gas industry with integrity, reliability and consistent delivery.',
      start_url: '/',
      theme_color: '#fff',
      background_color: '#fff',
      display: 'standalone',
      orientation: 'landscape',
      config: {
        outfile: "manifest.json",
      }
    }),
    
    // orama({
    //   // We can generate more than one DB, with different configurations
    //   mydb: {
    //     // Required. Only pages matching this path regex will be indexed
    //     pathMatcher: /.*/,

    //     // Optional. 'english' by default
    //     language: 'english',

    //     // Optional. ['body'] by default. Use it to constraint what is used to
    //     // index a page.
    //     contentSelectors: ['h1', 'main']
    //   }
    // })
  ],
  vite: {
    build: {
      assetsInlineLimit: 0
    },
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