# Siddi Vinayaka Youth Association - Ganesh Utsav Committee Website

A premium, highly responsive static website built with traditional Indian aesthetics and modern web design principles.

## Features
- **Premium Aesthetics:** Warm golden and deep maroon/saffron color palette, clean geometric fonts, subtle glowing aura behind Ganesha, and traditional divider designs.
- **Single Page Scroll:** Sticky navbar that turns solid on scroll, smooth section navigation.
- **Dynamic Timeline:** Journey section showing historical themes, tags, and clickable filters that scroll directly to the gallery.
- **Dynamic Programs:** Easily populated grids for annual events.
- **Masonry Gallery & Lightbox:** Responsive staggered gallery with filtering (All, 2025, 2024, 2023, Programs) and a full-featured modal supporting arrow keys (`Left`/`Right`) and `Escape` key close.
- **Accessibility & Optimization:** Fully responsive down to 320px mobile screens, lazy loading images, proper contrast ratios, and semantic HTML5.

---

## Folder Structure

```
GaneshPage/
├── Logo/
│   ├── logo.jpeg             <-- Association Logo
│   └── Ganeshmainimage.jpeg  <-- Ganesh Hero Banner Image
├── PrevYearsPrograms/
│   └── [9 celebration images]
├── css/
│   └── style.css             <-- Premium CSS design system, colors, variables, animations, media queries
├── js/
│   ├── data.js               <-- DATA SOURCE: Change site text and add new photos here!
│   └── app.js                <-- JavaScript logic: Navigation, filters, lightbox modal, scroll reveal
├── index.html                <-- Core HTML structure
└── README.md                 <-- This guide
```

---

## How to Edit Site Content & Add Images

To make edits, you **do not** need to edit the HTML file or code in CSS/JS. You only need to edit **`js/data.js`**. 

Open `js/data.js` in a text editor (like Notepad, VS Code, or Notepad++) and update the fields:

### 1. Changing Text or Links
Simply edit the text inside the quotation marks:
```javascript
committeeName: "Siddi Vinayaka Youth Association",
tagline: "Celebrating devotion, unity, and tradition",
```

### 2. Adding a New Photo to the Gallery
Scroll down to the `gallery` array in `js/data.js` and add a new item block inside the square brackets. Make sure to copy the image file to the appropriate folder (e.g. `PrevYearsPrograms/` or a new folder you create):
```javascript
{
  src: "PrevYearsPrograms/my_new_photo.jpg",
  title: "Devotional Singings",
  year: 2024,
  category: "programs",
  desc: "Evening Bhajan Session with local youth group members."
}
```
*Note: Make sure to separate items with commas `,`.*

### 3. Adding a New Year to the Timeline
To add a new year, add a block under the `journey.years` array in `js/data.js`:
```javascript
{
  year: 2026,
  theme: "New Theme Name",
  desc: "Brief description of this year's focus.",
  highlights: ["Tag 1", "Tag 2", "Tag 3"]
}
```

---

## How to Run Locally & Deploy

### Running Locally
* Just **double-click `index.html`** to open it instantly in any web browser!
* No compilation or installation (`npm install`) is needed.

### Deploying Online
Because this is a completely static, high-performance website, you can host it for free on any platform:
1. **GitHub Pages:** Upload the entire folder to a repository and enable GitHub Pages in settings.
2. **Netlify:** Drag and drop the folder onto the Netlify dashboard.
3. **Vercel:** Run `vercel` in this folder using their CLI, or link it via GitHub.
