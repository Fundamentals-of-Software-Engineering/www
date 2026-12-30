# Fundamentals of Software Engineering

This is the official website for **Fundamentals of Software Engineering** (FOSE) - a comprehensive guide that bridges the gap between knowing how to code and becoming an effective software engineer.

Visit the site at [fundamentalsofswe.com](https://fundamentalsofswe.com)

## About the Book

*Fundamentals of Software Engineering* covers the essential skills and knowledge that will serve you throughout your entire career:

- Reading and writing maintainable code
- Automated testing
- Working with existing codebases
- Software architecture
- User interface design
- Data management
- Production deployment
- Professional development
- Integrating AI tools into your workflow

These aren't trendy frameworks that become obsolete - these are timeless fundamentals that last a lifetime.

## Get the Book

- **O'Reilly Learning Platform**: [Immediate access](https://learning.oreilly.com/library/view/fundamentals-of-software/9781098143220/)
- **Amazon**: [Order now](https://www.amazon.com/Fundamentals-Software-Engineering-Coder-Engineer/dp/109814323X/)

## Podcast

Listen to the **FOSE Podcast** with Nate Schutta and Dan Vega. Search the archive by topic, save episodes, or jump to a chapter. Bookmarks and listening progress stay in the current browser.

[Listen to episodes](https://fundamentalsofswe.com/podcast)

## About the Authors

### Nathaniel Schutta
Software architect focused on cloud computing and building usable applications. Seasoned speaker, adjunct professor at the University of Minnesota, and author of multiple books including *Presentation Patterns*, *Thinking Architecturally*, and *Responsible Microservices*.

- [Twitter/X](https://twitter.com/ntschutta)
- [Bluesky](https://bsky.app/profile/nts.bsky.social)
- [LinkedIn](https://www.linkedin.com/in/ntschutta)
- [Website](https://ntschutta.io)

### Dan Vega
Spring developer advocate with over 20 years of software development experience. Passionate about sharing knowledge as a blogger, YouTuber, course creator, and speaker.

- [Twitter/X](https://twitter.com/therealdanvega)
- [Bluesky](https://bsky.app/profile/danvega.dev)
- [LinkedIn](https://www.linkedin.com/in/danvega)
- [YouTube](https://www.youtube.com/@DanVega)
- [GitHub](https://github.com/danvega)
- [Website](https://www.danvega.dev)

---

## Running the site

The site uses Nuxt 4, Vue 3, Tailwind CSS, and Pinia. Nuxt Content indexes Markdown posts in SQLite. Nitro serves the podcast API.

Use `nvm install` to select the version in `.nvmrc`. Run `npm ci` and then `npm run dev` for a local preview. Use `npm run build` for production.

The archive works without credentials using the [public Transistor feed](https://feeds.transistor.fm/fundamentals-of-software-engineering). With `TRANSISTOR_API_KEY` and `TRANSISTOR_SHOW_ID` configured, it prefers the Transistor API and falls back to RSS. Both episode routes share a 15-minute cache.

New episodes appear automatically. The Watch button uses the Transistor video URL or the YouTube link in the RSS feed’s `podcast:contentLink`. If a video is missing from the feed, add its YouTube ID to the episode in `server/lib/podcast.ts` alongside the optional summary, topic, and custom slug. Episodes without a video keep their audio controls.

To check parsing on Node 22, run `node --experimental-strip-types --test tests/podcast.test.mjs`.

The homepage keeps the book reviewers’ endorsements in `app/pages/index.vue`. The separate reader excerpts and source links are curated in `app/components/Testimonials.vue`.

## Speaking and workshops

Each talk has one Markdown page in `content/speaking/`. Use the talk title, a one-sentence description, and a list of related chapter numbers in the front matter. The filename sets the URL. For example, `thinking-architecturally.md` lives at `/speaking/thinking-architecturally`.

For a repeat appearance, add an entry to `app/data/speaking.ts` using the existing talk path. Include the conference, city, speaker names, format and date. Dates are ISO calendar dates. If only the conference dates are known, supply both `start` and `end`. Add an `eventUrl` for registration, a YouTube `videoId` for the recording, and a `slidesUrl` as they become available. The homepage shows the next event. A conference moves into the archive the day after its last date, using UTC.

The existing lab guides and Porto keynote come from `app/data/workshops.ts` and keep their original URLs. They are included automatically under the Fundamentals talk. A separate presentation at the same conference gets its own speaking entry so the slides and recording stay with the right session.

## Blog

Add a Markdown file under `content/blog/` with `title`, `description`, `author` (a slug from `app/data/authors.js`), `publishedAt` (YYYY-MM-DD), and `published`. The optional `category` appears above the post in the archive. The blog features the newest published article, using the path as a tie-breaker for posts on the same day.

Keep drafts under `drafts/blog/` outside Nuxt Content. Move them into `content/blog/` and set `published: true` to publish.

## Theme and search

[Pressworks](themes/pressworks/README.md) provides the shared Tailwind preset and styles. The production sitemap at `/sitemap.xml` combines the public page routes, published blog articles, joint talks and podcast episodes. Keep the Google verification HTML file in `public/` so Search Console can reconfirm ownership.

## Review and release

The Netlify site is `fundamentalsofswe`. Production follows `main`. Open a draft pull request from the refresh branch against `main` and share the Netlify Deploy Preview for review. Preview builds set an X-Robots-Tag of noindex and disable the first-party counters. Keep the PR unmerged until review is complete.

Run `FOSE_URL=https://your-preview-host CHECK_PREVIEW=1 node tests/preview.mjs` to check the main pages, structured data, social images, feed, and error page. For local builds, run `npm run build`, start `node .output/server/index.mjs` and run `node tests/preview.mjs` in a second terminal. Add `?trackVitals=true` to inspect timing diagnostics in the browser console.

The blog feed is at `/blog/rss.xml`. The server renders 1200 × 630 sharing cards under `/share/` from known titles and bundled font assets. When adding a top-level page, add a title in `server/routes/share/[...path].get.ts`.

In the Netlify production context, the site counts outbound book links, audio starts, PDF clicks, lab links and resource clicks. Each key in the private Netlify Blobs store `fose-counts` holds a daily UTC total, for example `2027-01-02/podcast-play`. Event names are listed in `shared/events.ts`. The counters store no visitor identifiers. They measure interactions, not completed purchases or downloads. Browser Do Not Track and Global Privacy Control settings suppress counting.
