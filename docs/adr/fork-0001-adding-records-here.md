# This fork adds records from Home Assistant

Supersedes [ADR 0007](0007-adding-records-is-discogs-job.md), in this fork only. The original project removed adding because Discogs does it well. Here the owner wants one place to browse and to add, so an administrator can find a **Release** and add it to a **Collection** as a new **Record**, from an Add tab.

## Decisions

- **Kept apart from the original code**, so that its updates merge cleanly: `adding.py` on the server, `frontend/src/add/` in the panel, and a few lines that call them. Its words are in English only, outside `locales/`, where a string must exist in every language.
- **Discogs stays the database** (ADR 0001). A copy goes to the "Uncategorized" folder, like with Discogs' own button.
- **A search is sent on purpose, never while typing.** Every request counts against the 60 a minute Discogs allows.
- **A barcode is tried with and without its leading zero** (UPC and EAN), and in every format.
- **Once Discogs has added the copy, the command never fails.** An error would invite a second try, and so a second copy. A grade or note that could not be written is told apart (`details_saved`).
- **An add without a clear answer is not repeated.** Discogs may have done it: the user is told to look first.
- **Only the new copy is read back**, not the whole **Collection**. If that fails, the whole **Collection** is.
- **Administrators only**, checked on the server.

No camera scanner yet.
