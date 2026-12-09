import { readFileSync } from "node:fs";
import pluginRss from "@11ty/eleventy-plugin-rss";
import markdownItAnchor from "markdown-it-anchor";
import markdownItFootnote from "markdown-it-footnote";
import site from "./content/_data/site.js";

// "01 Apr, 2026" — Bear's default "d M, Y" format, shown in site.timezone.
const formatOptions = { day: "2-digit", month: "short", year: "numeric" };
const inSiteTimezone = new Intl.DateTimeFormat("en-GB", { ...formatOptions, timeZone: site.timezone });
// YAML reads a date with no time (`2026-10-15`) as midnight UTC. Show those as the
// calendar date written, rather than shifting them to the previous day.
const asWritten = new Intl.DateTimeFormat("en-GB", { ...formatOptions, timeZone: "UTC" });
const isoOptions = { year: "numeric", month: "2-digit", day: "2-digit" };
const isoInSiteTimezone = new Intl.DateTimeFormat("en-CA", { ...isoOptions, timeZone: site.timezone });
const isoAsWritten = new Intl.DateTimeFormat("en-CA", { ...isoOptions, timeZone: "UTC" });
const isDateOnly = (d) => d.getUTCHours() === 0 && d.getUTCMinutes() === 0 && d.getUTCSeconds() === 0 && d.getUTCMilliseconds() === 0;

// RFC 3339 timestamp in site.timezone, e.g. "2026-11-30T21:08:23-05:00".
const rfc3339InSiteTimezone = new Intl.DateTimeFormat("en-CA", {
  timeZone: site.timezone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZoneName: "longOffset",
});

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("content/img");
  eleventyConfig.addPassthroughCopy("content/styles");

  // Inline an SVG from content/ directly into HTML so it inherits CSS currentColor (e.g. var(--text-color)).
  eleventyConfig.addShortcode("inlineSvg", (filePath) =>
    readFileSync(new URL(`./content/${filePath}`, import.meta.url), "utf8").trim()
  );

  // Footnotes, and heading ids (`## Work` gets id="work") so #links to sections work.
  eleventyConfig.amendLibrary("md", (md) => {
    md.use(markdownItFootnote);
    md.use(markdownItAnchor, { slugify: eleventyConfig.getFilter("slugify"), tabIndex: false });
  });

  eleventyConfig.addFilter("bearDate", (value) => {
    const date = new Date(value);
    const format = isDateOnly(date) ? asWritten : inSiteTimezone;
    const parts = Object.fromEntries(format.formatToParts(date).map((p) => [p.type, p.value]));
    return `${parts.day} ${parts.month}, ${parts.year}`;
  });

  // "2026-04-01" in site.timezone (used for <time datetime="...">, independent of build server TZ).
  eleventyConfig.addFilter("isoDate", (value) => {
    const date = new Date(value);
    const format = isDateOnly(date) ? isoAsWritten : isoInSiteTimezone;
    const parts = Object.fromEntries(format.formatToParts(date).map((p) => [p.type, p.value]));
    return `${parts.year}-${parts.month}-${parts.day}`;
  });

  // Provides the htmlToAbsoluteUrls filter used in feed.njk.
  eleventyConfig.addPlugin(pluginRss);

  // Format RFC 3339 dates in site.timezone (e.g. -05:00 / -04:00) instead of UTC `Z`.
  // Date-only values stay as UTC midnight so they don't shift to the previous calendar day.
  eleventyConfig.addFilter("siteRfc3339", (value) => {
    const date = new Date(value);
    if (isDateOnly(date)) return date.toISOString().replace(/\.\d{3}Z$/, "Z");
    const parts = Object.fromEntries(rfc3339InSiteTimezone.formatToParts(date).map((p) => [p.type, p.value]));
    const offset = parts.timeZoneName === "GMT" ? "+00:00" : parts.timeZoneName.replace("GMT", "");
    return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}${offset}`;
  });

  return {
    dir: { input: "content" },
  };
}
