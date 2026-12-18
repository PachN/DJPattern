# DJPatterns

> Discover what you actually play before and after each track.

DJPatterns is a lightweight, fast tool for DJs who use **VirtualDJ**.
It analyzes your VirtualDJ library (`database.xml`) and play history
(`History/*.m3u`) to reveal your personal mixing patterns.

## ✨ Features

- **Play Count** – See how often you’ve played each track.
- **Track Transitions** – Discover which tracks you’ve played before and after each track.
- **Interactive Tree** – Explore how your track sequences unfold through an expandable tree.

## 🚀 Getting Started

DJPatterns comes as a **single HTML file**.

- No installation required.
- No server required.
- No internet connection required.

![Overview](docs/screenshots/01-overview.png)

---

## Contents

- [Quick start](#quick-start)
- [How it works](#how-it-works)
- [The screen at a glance](#the-screen-at-a-glance)
- [Played after / Played before](#played-after--played-before)
- [Exact sequence vs. general mode](#exact-sequence-vs-general-mode)
- [All tags and info](#all-tags-and-info)
- [Quick filters](#quick-filters)
- [Search](#search)
- [Keyboard shortcuts](#keyboard-shortcuts)
- [Performance](#performance)
- [Test data](#test-data)
- [FAQ](#faq)

---

## Quick start

1. Download `DJPatterns.html` and double-click it. **Microsoft Edge or Google Chrome** is recommended.
2. Click **Open VirtualDJ folder…** and choose your VirtualDJ folder. On Windows that is usually one of these:
   - `%LOCALAPPDATA%\VirtualDJ`
   - `Documents\VirtualDJ`
3. Pick a track on the left and explore.

The browser remembers the folder. Next time, just click **Load “VirtualDJ”** or **Reload**.

Switch the language at the top right (**DE / EN**). The choice is saved.

> **Your history is empty?** VirtualDJ only writes a track into the history after it has played for about 45 seconds. Until then DJPatterns can only show the database. Untick “played tracks only” to see it.

---

## How it works

| Source | What DJPatterns reads from it |
|---|---|
| `database.xml` | Every track with its tags (artist, title, genre, BPM, key, …), VirtualDJ's analysis, cue points and play count |
| `History/**/*.m3u` | One file per set or day, in the order the tracks were played. This is where the "before" and "after" relationships come from |

- History files are sorted by the date in their file name, such as `2026-10-31.m3u` or `2026-10-31 (Club).m3u`. Subfolders like `History/2026/10/` are included.
- A transition never crosses from one history file into the next, so the last track of one gig is never counted as "before" the first track of the next one.
- If the same track was loaded twice in a row, it counts as one play.
- Only **audio and video files** are considered (mp3, wav, flac, aiff, ogg, m4a, mp4, mkv, mov, webm, avi, …). VirtualDJ edits (`.vdjedit`), sampler files (`.vdjsample`) and other non-media entries are hidden. The status bar shows how many were skipped.
- Tracks that appear in the history but are missing from `database.xml` are still shown, using the artist and title stored in the history file.

---

## The screen at a glance

| Area | What it shows |
|---|---|
| **Top bar** | Open/reload the folder, statistics (tracks, plays, sessions, load time), language switch |
| **Left: track list** | All tracks with BPM, key (Camelot) and play count. Sortable by most played, name, last played, BPM, key, genre, year, rating, length or recently added |
| **Right, top: selected track** | Title, play statistics and info chips (BPM, key, genre, year, length, album, label, rating, bitrate). The chips double as [quick filters](#quick-filters) |
| **Right, bottom: tree** | Two tabs, **Played after** and **Played before** |

---

## Played after / Played before

Each tab is its own tree. Every row shows:

- the track, with **BPM** and **key** in Camelot notation,
- **how often** that transition happened, for example `11×`,
- the **share** of all transitions from the parent, for example `45.8 %`, with a bar.

Click ▸ or press → to expand a row and see what came next (or before) in that chain. Each tab keeps its own expanded rows, selection and scroll position, so you can switch back and forth freely with a click or the **Tab** key.

**Key colours** compare each track with its neighbour in the chain:

- 🟢 green means the same key or a harmonically compatible one (Camelot ±1 or the relative major/minor),
- 🔴 red means not harmonically compatible.

A purple ↻ marks a track that already appears earlier in the same chain.

Hover over a row to see the track's details and the full sequence:

![Played before with tooltip](docs/screenshots/02-played-before.png)

**Double-click** a row (or press **Enter**) to make that track the new root. **Alt+←** or the ◀ button goes back.

Use **min. ×** to hide rare transitions, and **Collapse** to fold the tree.

---

## Exact sequence vs. general mode

| Mode | What the children of a row mean |
|---|---|
| **Exact sequence** (default) | What was played after **exactly this chain**. For example, Root → A → **?** only counts the times A followed the root. This shows your real, repeated sequences. |
| **General (per track)** | What was played after this track **in general**, no matter how you got there. This is useful to explore all options from a track. |

---

## All tags and info

Click **All tags & info** to see everything known about the selected track:

![All tags](docs/screenshots/03-all-tags.png)

- **ID3 tags (MP3 standard).** Every standard field is always listed with its frame ID, even when VirtualDJ has not stored it yet (shown as “—”). The fields are: TIT2 Title, TPE1 Artist, TPE2 Album artist, TALB Album, TIT3 Subtitle/remix, TPE4 Remixer, TCON Genre, TDRC Year, TDOR Original year, TRCK Track no., TPOS Disc no., TCOM Composer, TEXT Lyricist, TPE3 Conductor, TOPE Original artist, TPUB Label, TIT1 Grouping, TBPM BPM, TKEY Key, TLEN Length, TMOO Mood, TLAN Language, TMED Media type, TCMP Compilation, TSRC ISRC, TCOP Copyright, TENC Encoded by, TSSE Encoder, POPM Rating, COMM Comment, USLT Lyrics, APIC Cover, and the TXXX user fields.
- **VirtualDJ info:** play count, first seen, first/last played, bitrate, gain, colour, file modified.
- **VirtualDJ analysis:** detected BPM and alternative BPM, key, volume correction, beat grid, audio signature.
- **Cue points and markers:** named cues, automix start and end, fade points, remix points.
- **File:** path and size.
- Any attribute DJPatterns does not know yet is still shown with its raw name.

---

## Quick filters

The info chips of the selected track are filters. **Click a chip** and the track list **and both tree tabs** update immediately. Click the chip again to remove the filter.

![Quick filters](docs/screenshots/04-quick-filters.png)

| Chip | Filters to |
|---|---|
| BPM | ±3 BPM around the selected track |
| Key | harmonically compatible keys (same, Camelot ±1, relative major/minor) |
| Genre / Album / Label | exactly the same value |
| Year | the same decade, for example the 1990s |
| Length | ±30 seconds |
| Rating / Bitrate | at least the same value |

- Filters can be combined, and they also combine with the search.
- Active filters are listed in a bar at the top. Remove them one by one with ✕ or all at once.
- While filters are active, the tabs show how many transitions are left, for example “6 of 24”.
- Filters stay active when you pick another track.

---

## Search

The search box (**Ctrl+F**) searches all tags, comments and the file path. You can also search by field:

![Field search](docs/screenshots/05-field-search.png)

| Example | Meaning |
|---|---|
| `house` | free text in any tag, comment or path |
| `genre:techno` | genre contains “techno” |
| `artist:` `title:` `album:` `label:` `remix:` `comment:` | text in that field |
| `bpm:120-128` | BPM range |
| `key:8A` or `key:Am` | exactly this key |
| `harm:8A` | harmonically compatible with 8A |
| `year:1990-1999` | year range |
| `stars:>=4` | rating of at least 4 |
| `plays:>10` | played more than 10 times |
| `len:<5` | shorter than 5 minutes |

Ranges accept `a-b`, `>x`, `>=x`, `<x` and `<=x`. German field names work too (`jahr:`, `tonart:`, `länge:`, …).

---

## Keyboard shortcuts

| Key | Action |
|---|---|
| ↑ / ↓, Page Up / Page Down | move |
| → | expand |
| ← | collapse, or jump to the parent |
| Enter / double-click | make this track the new root |
| Alt+← | back to the previous root |
| Tab (in the tree) | switch between *Played after* and *Played before* |
| Ctrl+F | search |

---

## Performance

DJPatterns is built for very large libraries and long histories:

- `database.xml` and the history are scanned as plain text with no XML/DOM parser. Rarely used fields are only read when you open a track's details.
- The whole history is stored as one `Int32Array`, with an index of every position at which each track was played.
- Children of a tree node are computed **only when you expand it**, in time proportional to how often that track was played, independent of library size.
- Both the track list and the tree are **virtualised**: only the visible rows exist in the page, so thousands of expanded rows stay smooth.

Measured with a generated library of **200,000 tracks, ~490,000 plays and 10,000 sessions**: about 3 seconds to load and analyse, and under 5 ms to expand a node.

---

## Test data

- **`Testdaten/VirtualDJ`** is a ready-made, fictional VirtualDJ folder: 800 tracks with full tags and cue points, and 48 gigs (club, rave, wedding, birthday) from January 2025 to October 2026. Open this folder in DJPatterns to try everything out.
- Regenerate it: `node tools/gen-testdaten.js <target folder>`
- Create a large stress-test library: `node tools/gen-lasttest.js <target folder> 200000 10000` (tracks, sessions)

All names in the test data are made up.

---

## FAQ

**Which browsers are supported?**
Edge and Chrome support everything, including remembering the folder. Firefox and Safari can still open the folder through a fallback, but cannot remember it between visits.

**Does DJPatterns change my VirtualDJ files?**
No. It only reads them.

**Why is a track missing from the tree?**
Check the active quick filters, the search box and **min. ×**. Non-media files are never shown.

**Can it read the tags directly from my MP3 files?**
Not yet. It currently uses what VirtualDJ stores in `database.xml`. All ID3 fields are already listed, so values appear as soon as VirtualDJ writes them.
