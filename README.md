# Downtown 101

A checklist of 101 places to eat in downtown Manhattan. My girlfriend and I are working through it;
you're welcome to use it too.

**Live:** https://xlt.pw/downtown-101/

![Downtown 101](og.png)

## Why it exists

Every "best restaurants" list is either 20 places you've already heard of or 500 you'll never get
to. 101 is small enough to finish and big enough that cutting hurt. No tasting menus, and nothing
you have to book a month out.

## How the list was made

- It's anchored on SoHo, and everything is judged from there: what's around the corner, what's a
  walk, what's worth the train.
- Places were picked on their standing with longtime locals, not on review counts.
- It was researched and argued over with Claude across one long afternoon, then cut from about 125
  places down to 101. The thirteen that just missed are named at the bottom of the page.

## What to trust

- Every place was open on November 27, 2026.
- Hours, signature dishes and some background details haven't been checked against each
  restaurant. Confirm before a long trip.
- The star ratings are opinions.

## How it works

One HTML file. No build step, no dependencies beyond three web fonts, no tracking.

- Fill in a ring when you've eaten somewhere. It stamps the date and opens one slim line: a note,
  a verdict (skip it, solid, loved it) and photos.
- Notes are read for two things. A score written as `8/10` or `4/5` is picked out, and so is what
  you ate if you write "had the ...". Both show as tags and feed the stats.
- Photos are shrunk in the browser and kept in IndexedDB, up to four a place. The latest ones show
  on the poster.
- **Map**, **Cuisines**, **Our notes** and **Stats** are other views of the same list.
- Ticks and notes are saved in your browser's `localStorage`, photos in IndexedDB. Nothing is sent
  anywhere, and nothing syncs between devices.

To run it, open `index.html` in a browser.

## Make your own

Fork it and swap the list. Everything lives at the top of the `<script>` in `index.html`:

- `SECS` and `INTRO`: the ten sections and their one-line notes.
- `P`: one row per place, in this order: name, section, neighborhood, price (1 to 4), stars
  (1 to 3), where the cooking comes from, tags, why go, what to order, how to get in.
- `MEAL` and `EMO`: one entry per place, in the same order as `P`, for which meals it suits and its
  dish icon.
- `HOODS`, `XY` and `POS`: neighborhood names, rough distances from home, and positions on the map.

## Suggest a place

[Open an issue](https://github.com/xaviertorgerson/downtown-101/issues/new) with the place, what to
order and why it beats something already on the list. The list stays at 101, so every addition
needs a cut.

## After changing the list

The list lives in the script at the bottom of `index.html`. The same file also carries a plain HTML
copy of it inside `<main>` and a schema.org `ItemList` in `<head>`, so the page reads without
JavaScript and search engines see all 101 places. Both are generated; rewrite them with:

```sh
node tools/static.mjs
```

## Publishing

The live copy is served from the [`xlt.pw`](https://github.com/xaviertorgerson/xlt.pw) repo, which
only hosts it. This repo is where the page is developed. To publish a change:

```sh
cp index.html og.png ../xlt.pw/downtown-101/
cd ../xlt.pw && git checkout -b downtown-101-sync && git add downtown-101 \
  && git commit -m "downtown-101: sync with the downtown-101 repo" && git push -u origin downtown-101-sync
```

Then open a pull request to `main`. GitHub Pages publishes it about a minute after the merge.

## Licence

MIT. See [LICENSE](LICENSE).
