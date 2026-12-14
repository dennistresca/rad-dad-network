// Parses a podcast RSS feed (as fetched directly in the browser) into a
// plain list of episodes. Anchor/Spotify-for-Podcasters feeds send an
// Access-Control-Allow-Origin: * header, so this can run client-side with
// no build-time step or proxy.

// Some feeds double-encode entities (e.g. a literal "&#39;" left over after
// an already-escaped description gets XML-decoded once). A <textarea> only
// ever treats its content as text, never markup, so this is a safe way to
// get the browser's own HTML-entity decoding without an XSS risk.
function decodeEntities(text) {
  const el = document.createElement("textarea");
  el.innerHTML = text;
  return el.value;
}

function stripHtml(html) {
  return decodeEntities(String(html ?? "").replace(/<[^>]*>/g, ""))
    .replace(/\s+/g, " ")
    .trim();
}

function truncate(text, maxLength) {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trimEnd()}…`;
}

// Episodes are released in Central time, so the calendar date shown to
// listeners must be the Central date. Slicing the UTC timestamp instead
// pushes an evening release (e.g. 10:47 PM CDT) onto the next day.
const CENTRAL_DATE = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Chicago",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function toCentralDate(parsed) {
  return CENTRAL_DATE.format(parsed);
}

// Shows sometimes cross-post an episode into another show's feed (e.g. a
// Check-Six Radio episode published as a bonus in the Dancing With the Odds
// feed). The site should list each show's own episodes only, so an item is
// treated as a cross-post when either:
//   - its <link> points at a different show's page on raddadnetwork.com, or
//   - its audio is a copied file (Captivate serves those from
//     podcasts.captivate.fm/media/), not one of this show's own episodes
//     (episodes.captivate.fm/episode/).
function isCrossPost(item, showSlug) {
  const link = item.querySelector("link")?.textContent?.trim() || "";
  const linkedShow = link.match(/raddadnetwork\.com\/shows\/([^/?#]+)/i)?.[1];
  if (showSlug && linkedShow && linkedShow !== showSlug) return true;
  const audioUrl = item.querySelector("enclosure")?.getAttribute("url") || "";
  return /^https?:\/\/podcasts\.captivate\.fm\/media\//i.test(audioUrl);
}

export function parseFeedEpisodes(xmlText, maxCount = 4, showSlug = null) {
  const doc = new DOMParser().parseFromString(xmlText, "application/xml");

  if (doc.querySelector("parsererror")) {
    throw new Error("Failed to parse RSS feed XML");
  }

  const items = Array.from(doc.querySelectorAll("item")).filter((item) => !isCrossPost(item, showSlug));

  return items
    .map((item) => {
      const enclosure = item.querySelector("enclosure");
      const published = new Date(item.querySelector("pubDate")?.textContent);
      const validDate = !Number.isNaN(published.getTime());
      return {
        guid: item.querySelector("guid")?.textContent?.trim() || null,
        publishedAt: validDate ? published.toISOString() : null,
        title: stripHtml(item.querySelector("title")?.textContent),
        description: truncate(stripHtml(item.querySelector("description")?.textContent), 220),
        date: validDate ? toCentralDate(published) : null,
        link: item.querySelector("link")?.textContent?.trim() || "#",
        audioUrl: enclosure?.getAttribute("url") || null,
        audioType: enclosure?.getAttribute("type") || "audio/mpeg",
      };
    })
    .filter((episode) => episode.date)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, maxCount);
}

export async function fetchFeedEpisodes(feedUrl, maxCount = 4, showSlug = null) {
  const response = await fetch(feedUrl);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const xml = await response.text();
  return parseFeedEpisodes(xml, maxCount, showSlug);
}
