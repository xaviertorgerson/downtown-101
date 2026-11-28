# Downtown 101

One page, `index.html`, with no build step. The README says what it is and how to publish it.

- **The list is exactly 101 places** and lives in the `P` array in the page script. After any change to
  it, run `node tools/static.mjs`: it rewrites the plain HTML copy inside `<main>` and the schema.org
  `ItemList` in `<head>`, which are what a search engine or AI crawler reads. `node tools/static.mjs
  --check` fails when they are stale. Never edit the text between the `plain` and `ld` markers by hand.
- **The page stays findable.** Keep the title, description, canonical address
  (`https://xlt.pw/downtown-101/`), link-preview tags and `og.png`.
- **The page leads home.** The footer credits Xavier Torgerson at `https://xlt.pw` and links this repo.
- **Nothing invented.** A place is on the list because it was checked to be open; a fact in "why go"
  that was not checked is not stated as certain. No affiliate links, no trackers.
- **The design is the red poster, the ten coloured lines and the rings.** Function first; theme only
  where it helps reading the list.
- **Publishing:** changes land here by pull request, then `index.html` and `og.png` are copied to the
  `downtown-101/` folder of the `xlt.pw` repo by its own pull request. The copy there is never edited.
