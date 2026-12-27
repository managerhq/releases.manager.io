// The pages that exist once per language besides the releases: the home page, the feed and the llms files.
import fs from "node:fs";

export default function () {
  const languages = JSON.parse(fs.readFileSync("src/_data/languages.json", "utf8"));
  return { homes: languages.map((language) => ({ lang: language.code, url: language.code === "en" ? "/" : `/${language.code}/` })) };
}
