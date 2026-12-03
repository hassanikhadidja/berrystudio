<p align="center">
  <img src="readme-pics/logo.png" alt="Berry Studio wordmark" width="280">
</p>

<p align="center">
  <img src="readme-pics/mascot.png" alt="Berry, a pixel strawberry in glasses, holding a code mark" width="220">
</p>

<h1 align="center">Websites with a bit of flavor.</h1>

<p align="center">
  The studio site for Berry. A strawberry runs the front door.<br>
  Behind it: stores, invitations, a nutrition site, and a portfolio that scrolls before you click.
</p>

<p align="center">
  <a href="https://dev.berrystudio.shop"><strong>Taste it live</strong></a>
  &nbsp;·&nbsp;
  <a href="mailto:contact@berrystudio.shop">contact@berrystudio.shop</a>
</p>

---

## The counter

Four plates, straight from the project cards. The files in `readme-pics` are copies of the sources in `public/berry`, plus the logo.

<p align="center">
  <img src="readme-pics/badee-devices.jpg" alt="Badee Beauty on a phone and a tablet" width="48%">
  <img src="readme-pics/badee-desktop.jpg" alt="Badee Beauty desktop storefront" width="48%">
</p>

<p align="center"><strong>Badee Beauty</strong> · a live beauty store, catalog to cart</p>

<p align="center">
  <img src="readme-pics/wellnest-devices.jpg" alt="WELLNEST on a phone and a tablet" width="48%">
  <img src="readme-pics/wellnest-desktop.jpg" alt="WELLNEST desktop homepage" width="48%">
</p>

<p align="center"><strong>WELLNEST</strong> · family nutrition, questionnaire included</p>

<p align="center">
  <img src="readme-pics/portfolio-devices.jpg" alt="Portfolio on a phone and a tablet, with an inquiry form" width="48%">
  <img src="readme-pics/portfolio-desktop.jpg" alt="Portfolio homepage on a desktop" width="48%">
</p>

<p align="center"><strong>Portfolio</strong> · English and French, with a project inquiry form</p>

<p align="center">
  <img src="readme-pics/invitations.jpg" alt="All-occasion invitations on two phones" width="48%">
  <img src="readme-pics/invitations-rsvp.jpg" alt="Invitation guest list in Sheets and an admin dashboard" width="48%">
</p>

<p align="center"><strong>All-Occasion Invitations</strong> · the clip loops, then the guest list</p>

---

## How the kitchen is laid out

The site opens in **light mode**. Dark mode is a toggle, and the browser remembers it.

Scroll a project card sideways and the pictures move. Tap one, or follow **View project**, and you go inside. A project with a video plays it on repeat, sound off, right after the first picture.

| Craving | Where it lives |
| --- | --- |
| Words, prices, projects, reviews | `lib/site.ts` |
| The homepage | `components/home.tsx` |
| Cards you can scroll | `components/project-list.tsx` |
| The inside of a project | `components/project-article.tsx` |
| Berry, the hero | `components/hero.tsx` |
| Header, footer, the theme toggle | `components/chrome.tsx` |
| Red, night, and paper white | `app/globals.css` |
| The real pictures and the video | `public/berry` |
| The copies in this README | `readme-pics` |

Hide a project with `hidden: true`. It leaves the list, the sitemap, and its page. The write-up stays in the file for later.

When the public pages change, bump `contentUpdated` in `lib/site.ts`. The sitemap reads that date.

## The pantry

| | |
| --- | --- |
| Next.js 16 | the oven |
| React 19 | the plates |
| TypeScript | the recipe card |
| Tailwind CSS 4 | the garnish |
| Nodemailer | the waiter |
| Barlow | the handwriting |

No database. The menu is the code.

## Fire it up

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). If that seat is taken, Next will shout the port it used.

```bash
npm run build
npm start
npm run lint
```

## The mail slot

The contact form only sends when these exist. Keep the values out of git.

```bash
SMTP_HOST=
SMTP_PORT=465
SMTP_USER=
SMTP_PASS=
NOTIFY_EMAIL=
```

Port `465` is the default. The form wants a name, a real email, a business type, and a message.
