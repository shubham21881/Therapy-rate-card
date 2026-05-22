# Pranaa Therapy Rate Card - Next.js + Tailwind CSS

An exact replica of the Pranaa Therapy Rate Card, built with Next.js and Tailwind CSS, optimized for A4 printing.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## File Structure

```
/components
  - TherapyRateCard.jsx       (Main component with Tailwind classes)
/pages
  - index.js                   (Home page)
  - _app.js                    (App wrapper)
/styles
  - globals.css                (Tailwind directives + print styles)
/public
  - background.png             (REPLACE with your background image)
  - logo.png                   (REPLACE with Pranaa logo)
  - decor-top-right.png        (REPLACE with top-right decoration)
tailwind.config.js
postcss.config.js
```

## Replacing Images

Place these images in the `/public` folder:

1. **`background.png`** - Full A4 background image (recommended: 2480 x 3508 px for 300 DPI A4)
2. **`logo.png`** - The Pranaa logo
3. **`decor-top-right.png`** - The decorative element in the top-right corner

## Printing

- Open the page in your browser
- Press `Ctrl/Cmd + P`
- Select **A4** paper size
- Set margins to **None** or **Default**
- Enable **Background graphics** in print settings
- Print!

The layout is exactly 210mm × 297mm (A4 size).
