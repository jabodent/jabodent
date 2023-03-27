import type { ExternalImageService, ImageTransform } from "astro";
import { v2 as Cloudinary } from "cloudinary";

Cloudinary.config({
  cloud_name: "okikio-assets",
  secure: true
});

const service: ExternalImageService = {
  getURL(options: ImageTransform) {
    return Cloudinary.url(options.src as string, {
      transformation: [
        { aspect_ratio: "4:3", crop: "fill" },
        { quality: options.quality ?? "auto" },
        { crop: "scale", dpr: "auto", width: options.width, height: options.height },
        { crop: "limit", format: options.format },
      ]
    })
  },
  getHTMLAttributes(options) {
    const { src, format, quality, ...attributes } = options;
    return {
      ...attributes,
      loading: options.loading ?? 'lazy',
      decoding: options.decoding ?? 'async',
    };
  },
};


export default service;