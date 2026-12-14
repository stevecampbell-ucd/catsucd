# CATS@UCD website

Static website, no build tools required. Open index.html locally, or publish the contents of this folder on GitHub Pages from main / (root). Upload the **contents**, not the outer folder or ZIP. Upload in batches if using the GitHub web interface (maximum 100 files per upload and 25 MiB per file); preserve all directories. Do not configure the custom domain until ready to replace the existing site.

## Updating publications

Open `publications.html` in GitHub and click the pencil to edit. Each year is a `<details class="publication-year">` section. Copy an existing `<li>...</li>` entry, paste it at the top of the appropriate `<ul>` and replace title, authors, journal and link URLs. Remove a preprint entry once it is published, if appropriate. Copy a whole year section for a new year; add `open` to keep that year expanded by default and remove it from the previous year. No scripts or build steps required.

Example entry (illustrative only):

```html
<li><em>Paper title</em><br>
Author A, <strong>Group member</strong><br>
<a href="https://doi.org/REPLACE">Journal reference</a>
[<a href="https://arxiv.org/abs/REPLACE">arXiv</a>]</li>
```

## Updating events

Open `events.html` and copy an existing `<article class="event-card">` block. Change the date and description, upload your photos into `images/events/` and change the image paths. A gallery containing multiple images automatically receives Previous, Next and Play slideshow controls. Single images are displayed without controls. Example:

```html
<article class="event-card">
  <div class="paragraph"><strong>Month Year:</strong> Event title</div>
  <div class="gallery" aria-label="Photo gallery">
    <img src="images/events/photo1.jpg" alt="Group photograph">
    <img src="images/events/photo2.jpg" alt="Workshop photograph">
  </div>
</article>
```

## Other updates

Team profiles are in `team.html`, projects in `projects.html`, personal profile in `steve-campbell.html`. Shared styles are in `style.css` and gallery behaviour in `site.js`. The uploads folder retains original file paths where possible for legacy PDF links; do not rename it. The six redundant SpeedDemon and ThermoComp pages have been removed; their project summaries remain on projects.html. External map embeds require internet access; external link availability is not guaranteed. The original source includes an unlinked `[arXiv]` label for the first preprint; this is intentionally unchanged.

## Images

Images are organised in `images/team/`, `images/logos/`, `images/icons/`, `images/events/`, `images/profile/`, `images/projects/` and `images/misc/`. Filenames use surnames, organisation names or event names; numeric suffixes distinguish different photographs or logo versions. Original PDF paths are unchanged.
