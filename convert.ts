import { writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import capitalize from "capitalize";
import YAML from "yaml";
import slug from "slug";

import data from "./delete-later-build/data.cjs";

const __dirname = dirname(fileURLToPath(import.meta.url));

console.log(data)

Promise.allSettled(data.services.map(x => {
  const { title, description, pageURL, url, article, image, keywords = "", ...frontmatter } = x;
  return writeFile(join(__dirname, "src/content/services", `${slug(x.title, { lower: true })}.mdx`), [
    "---",
    `${YAML.stringify({ 
      title: capitalize.words(title.trim()).replace(" And", " and"),
      description,
      ...frontmatter, 
      image: {
        ...image,
        src: image.src.replace("cloudinary/", "")
      }, 
      keywords: keywords.split(",").map(k => k.trim())
    }).trim()}`,
    "---",
    article.trim().split("\n").map(b => b.trim()).join("\n")
  ].join("\n"))
}))