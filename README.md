# Faiththinz Community: Members' Dashboard

Free members' platform for the Faiththinz Community: Morning Prayer and Morning School (Mixlr and YouTube), replays, the 7-Day Creation Prayer, the 101 series book of the month, the *Faith Things* monthly devotional downloads, Bible in One Year, the 24-hour Prayer Chain, giving, and links to Faiththinz Resources and the PDAC Foundation.

Live site: https://faiththinz-community.netlify.app

## How it's built
A plain static site, no build step. Netlify publishes this folder as it is.

- `index.html`: the whole dashboard (sign-up, layout, styles and script)
- `devo/`: each month's full Faith Things devotional (read and listen in the app)
- `kjv/`: the King James Bible, one file per book (public domain), for the in-app Bible reader
- `data.js`: the daily Bible readings (one-year and six-month plans) and each day's devotional title and scripture
- `downloads/`: the free monthly *Faith Things* PDFs and the full-year Bible Reading Plans PDF
- `logo.png`, `icon-512.png`, `apple-touch-icon.png`: logo and site icons
- `og-image.png`: the picture that shows when the link is shared

Member sign-ups are collected by Netlify Forms (form name `member-signup`). See them in Netlify under **Forms**.

## Making changes
Edit the files on GitHub and commit. Netlify redeploys automatically within a minute or two.
