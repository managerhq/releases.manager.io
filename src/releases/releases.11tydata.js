// Settings shared by all releases. A release is a folder named after its version, and holds everything that
// belongs to it and nothing that belongs to another release:
//   src/releases/26.12.27/en.md             the post, published at /26.12.27/
//   src/releases/26.12.27/de.md             the same post in German, published at /de/26.12.27/
//   src/releases/26.12.27/<name>.js         its interactive examples
// The folder name is the version, and the version is the date: 26.12.27 was released on 27 December 2026.
// "key" is the address of the release without a language; all its translations share it.
import fs from "node:fs";
import matter from "gray-matter";

const parts = (data) => data.page.filePathStem.split("/"); // ["", "releases", "26.12.27", "de"]
const version = (data) => parts(data)[2];
const lang = (data) => parts(data)[3];
// A translation carries only title, description, navTitle, sourceHash, labels (Manager's wording of the
// on-screen names in that language) and strings (the text of the interactive examples in that language)
// in its front matter; areas and previous always come from the English post, so they cannot drift apart.
const english = (data) => {
  const file = `src/releases/${version(data)}/en.md`;
  return fs.existsSync(file) ? matter(fs.readFileSync(file, "utf8")).data : {};
};

export default {
  layout: "release.njk",
  tags: "release",
  permalink: (data) => (lang(data) === "en" ? `/${version(data)}/` : `/${lang(data)}/${version(data)}/`),
  eleventyComputed: {
    lang,
    version,
    key: (data) => `/${version(data)}/`,
    released: (data) => {
      const [year, month, day] = version(data).split(".").map(Number);
      return new Date(Date.UTC(2000 + year, month - 1, day));
    },
    areas: (data) => english(data).areas,
    previous: (data) => english(data).previous,
    // The interactive examples of a release are the scripts in its folder.
    widgets: (data) => fs.readdirSync(`src/releases/${version(data)}`).filter((name) => name.endsWith(".js")).map((name) => name.slice(0, -3)).sort(),
  },
};
