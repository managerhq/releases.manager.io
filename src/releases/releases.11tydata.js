// Settings shared by all releases: src/releases/26.12.27.md becomes /26.12.27/.
// The file name is the version, and the version is the date: 26.12.27 was released on 27 December 2026.
// "key" is the address of the release without a language; translations share it (see src/translations).
const version = (data) => data.page.fileSlug;

export default {
  layout: "release.njk",
  tags: "release",
  lang: "en",
  permalink: (data) => `/${version(data)}/`,
  eleventyComputed: {
    version,
    key: (data) => `/${version(data)}/`,
    released: (data) => {
      const [year, month, day] = version(data).split(".").map(Number);
      return new Date(Date.UTC(2000 + year, month - 1, day));
    },
  },
};
