# NISHU Technology Solutions

Website for NISHU Technology Solutions. We build websites and business software for small businesses, from Madurai for clients across India.

## Features

- Works on mobile, tablet and desktop
- Sample phone preview for boutique, catering, clinic, interiors and coaching businesses
- Projects section with screenshots
- Services, experience, five-step process, about and common questions
- Contact form that opens WhatsApp with the message already typed
- Fixed Call and WhatsApp buttons on mobile

## Built with

- React
- Vite
- Plain CSS
- Bricolage Grotesque and Figtree fonts (installed from npm)

## Run on your computer

You need Node.js 20.19 or newer.

```bash
git clone https://github.com/Naveen3873/nishu-technology-reactjs-v1.git
cd nishu-technology-reactjs-v1
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173.

## Build for hosting

```bash
npm run build
```

The finished website is created in the `dist` folder. Upload that folder to any static host.

For Netlify or Vercel, connect this repository and use:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish folder | `dist` |

## Folder structure

```
index.html
src/
  main.jsx              App start point
  App.jsx               Page layout, footer and mobile bar
  data.js               Phone, email and all list content
  styles.css            Page styles
  screens.js            Phone preview designs for each business
  screens.css           Styles for those designs
  components/
    Header.jsx
    Hero.jsx
    PhonePreview.jsx
    Sections.jsx        Services, Experience, Process, About
    Projects.jsx
    Contact.jsx
```

## Change the content

- Phone, email, services, questions and projects: `src/data.js`
- Phone preview designs: `src/screens.js` and `src/screens.css`
- Headings and paragraphs: the files in `src/components`
- Colours: the `:root` block at the top of `src/styles.css`

If you change the phone number, update `PHONE`, `PHONE_LINK` and the number inside `whatsappLink` in `src/data.js`.

## Contact

- Phone and WhatsApp: +91 99524 40512
- Email: nishutechnologysolutions@gmail.com
