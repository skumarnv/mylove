# My Love — ReactJS romantic website

A dreamy, responsive love-story website built with React, Vite, Framer Motion and Lucide icons.

## Requirements
- Node.js 18.18+ (Node.js 20 LTS recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production
```bash
npm run build
npm run preview
```
The production website is generated in the `dist` folder.

## Add your memorable photos
1. Open `public/photos`.
2. Add your pictures and rename them `memory-1.jpg`, `memory-2.jpg`, `memory-3.jpg`, and `memory-4.jpg`.
3. Refresh the browser. The memory cards will show your photos.
4. To add more cards, add another object to the `memories` array near the top of `src/App.jsx`.

Keep personal photos private when choosing a hosting provider. Anyone who can access a publicly hosted page may be able to view its photos.

## Background melody
Tap **Play our melody** in the top-right corner. Browsers require a user gesture before audio can start. The project plays a soft, original ambient melody generated in the browser; no external music file or copyrighted song is bundled.

## Personalise the words
Edit the quote and welcome message in `src/App.jsx`, inside `HeartScene`.
Edit each memory title and caption in the `memories` array.

## Main structure
```text
mylove-react/
├── public/
│   └── photos/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```
