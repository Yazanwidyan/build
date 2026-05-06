const COLOR_MAP = {
  red: '#ef4444',
  blue: '#3b82f6',
  green: '#10b981',
  purple: '#8b5cf6',
  pink: '#ec4899',
  orange: '#f97316',
  amber: '#f59e0b',
  yellow: '#eab308',
  teal: '#14b8a6',
  cyan: '#06b6d4',
  indigo: '#6366f1',
  violet: '#7c3aed',
  rose: '#f43f5e',
  lime: '#84cc16',
  emerald: '#059669',
  sky: '#0ea5e9',
}

const DEFAULT_ACCENT = '#6366f1'

const ACCENT_VARIANTS = [
  '#6366f1', '#8b5cf6', '#4f46e5', '#a78bfa', '#818cf8', '#6d28d9',
]

const ROTATION_PALETTE = [
  '#ef4444', '#3b82f6', '#10b981', '#8b5cf6',
  '#ec4899', '#f97316', '#14b8a6', '#f59e0b',
]

let rotationIndex = 0

function detectColor(message) {
  const lower = message.toLowerCase()
  for (const [name, hex] of Object.entries(COLOR_MAP)) {
    if (lower.includes(name)) return { name, hex }
  }
  return null
}

function isColorRequest(message) {
  const lower = message.toLowerCase()
  return (
    lower.includes('color') ||
    lower.includes('colour') ||
    lower.includes('theme') ||
    detectColor(message) !== null
  )
}

function replaceColorsInFiles(files, newColor) {
  const updated = {}
  for (const [filename, content] of Object.entries(files)) {
    let newContent = content
    for (const old of ACCENT_VARIANTS) {
      newContent = newContent.split(old).join(newColor)
    }
    updated[filename] = newContent
  }
  return updated
}

function getNextRotationColor() {
  const color = ROTATION_PALETTE[rotationIndex % ROTATION_PALETTE.length]
  rotationIndex++
  return color
}

export function processStaticResponse(userMessage, currentFiles, currentColor = DEFAULT_ACCENT) {
  const lower = userMessage.toLowerCase()

  // ── Color change ─────────────────────────────────────────────────────
  if (isColorRequest(lower)) {
    const detected = detectColor(lower)
    const newColor = detected ? detected.hex : getNextRotationColor()
    const colorName = detected ? detected.name : 'a fresh color'
    const updatedFiles = replaceColorsInFiles(currentFiles, newColor)

    return {
      message: `Done! I changed the color to ${colorName} (${newColor}). 🎨 In CSS, colors use "hex codes" — a # followed by 6 characters mixing red, green, and blue light to make any color imaginable!`,
      concept: 'CSS Colors & Hex Codes',
      steps: [
        `"${colorName}" uses the hex code ${newColor}`,
        'Hex codes start with # and have 6 digits using 0–9 and A–F',
        'Try asking for another color: red, blue, green, pink, orange…',
      ],
      changes: Object.entries(updatedFiles).map(([file, content]) => ({
        file,
        action: 'modify',
        content,
        reason: `Updated accent color to ${colorName} (${newColor})`,
      })),
      newColor,
    }
  }

  // ── Text / heading ───────────────────────────────────────────────────
  if (lower.includes('title') || lower.includes('heading') || lower.includes('text') || lower.includes('words') || lower.includes('name')) {
    return {
      message: `Text in web pages lives inside HTML tags! Use <h1> for the main title, <h2> for sections, and <p> for regular text. Open the Files panel and look for text between those tags to change it!`,
      concept: 'HTML Text Elements',
      steps: [
        'Click "Files" in the top bar to see your code',
        'Find text between <h1>, <h2>, or <p> tags',
        'Edit the words to update what shows on screen',
      ],
      changes: [],
    }
  }

  // ── Spacing / layout ─────────────────────────────────────────────────
  if (lower.includes('space') || lower.includes('padding') || lower.includes('margin') || lower.includes('gap') || lower.includes('layout') || lower.includes('align')) {
    return {
      message: `Layout in CSS is all about boxes! Every element is a box, and you control its spacing with "padding" (space inside) and "margin" (space outside). Flexbox and Grid let you arrange boxes in rows and columns like magic!`,
      concept: 'The CSS Box Model & Layout',
      steps: [
        'padding: space between the content and the box edge',
        'margin: space between this box and other boxes',
        'display: flex; → lines elements up in a row',
      ],
      changes: [],
    }
  }

  // ── Font / size ──────────────────────────────────────────────────────
  if (lower.includes('font') || lower.includes('size') || lower.includes('bigger') || lower.includes('smaller') || lower.includes('large') || lower.includes('small')) {
    return {
      message: `CSS has many units for size! "px" means pixels (like tiny dots on your screen). "rem" is relative to the page's default size. Bigger number = bigger text. It's that simple!`,
      concept: 'CSS Font Sizes & Units',
      steps: [
        'fontSize: 16px  → 16 pixels tall',
        'fontSize: 2rem  → 2× the default (usually 32px)',
        'fontWeight: 700  → makes text bold!',
      ],
      changes: [],
    }
  }

  // ── Button ───────────────────────────────────────────────────────────
  if (lower.includes('button') || lower.includes('btn') || lower.includes('click')) {
    return {
      message: `Buttons are the heart of interactive apps! Style them with background for color, border-radius for rounded corners, and add cursor: pointer so users know they can click. A well-styled button makes people want to interact!`,
      concept: 'CSS Button Styling',
      steps: [
        'background: sets the button color',
        'border-radius: 8px  → rounds the corners',
        'cursor: pointer  → shows a hand icon on hover',
      ],
      changes: [],
    }
  }

  // ── Animation / hover / effects ──────────────────────────────────────
  if (lower.includes('animation') || lower.includes('animate') || lower.includes('transition') || lower.includes('hover') || lower.includes('effect') || lower.includes('move')) {
    return {
      message: `Animations make everything feel alive! CSS transitions smoothly morph between two states — like a button that changes color when you hover. It's like adding superpowers to your HTML elements!`,
      concept: 'CSS Transitions & Animations',
      steps: [
        'transition: all 0.3s ease;  → smoothly changes any property',
        ':hover  → activates styles when mouse moves over element',
        '@keyframes  → lets you create multi-step animations',
      ],
      changes: [],
    }
  }

  // ── Image / icon ─────────────────────────────────────────────────────
  if (lower.includes('image') || lower.includes('icon') || lower.includes('picture') || lower.includes('photo') || lower.includes('logo')) {
    return {
      message: `Images in HTML use the <img> tag with a src attribute pointing to the image URL. CSS lets you control the size with width and height, and border-radius can make images perfectly round — great for profile pictures!`,
      concept: 'HTML Images & CSS Sizing',
      steps: [
        '<img src="url" alt="description" />  → adds an image',
        'width: 100%  → makes image fill its container',
        'border-radius: 50%  → makes it a perfect circle',
      ],
      changes: [],
    }
  }

  // ── Responsive / mobile ──────────────────────────────────────────────
  if (lower.includes('mobile') || lower.includes('responsive') || lower.includes('phone') || lower.includes('screen') || lower.includes('tablet')) {
    return {
      message: `"Responsive design" means your app looks great on any screen! CSS media queries apply different styles based on the screen width. Your app should work just as well on a phone as on a big computer monitor.`,
      concept: 'Responsive Design & Media Queries',
      steps: [
        '@media (max-width: 768px) { }  → styles for small screens',
        'Flexbox and Grid automatically adapt to available space',
        'Use % or vw/vh units for sizes that scale with the screen',
      ],
      changes: [],
    }
  }

  // ── General fallbacks ─────────────────────────────────────────────────
  const fallbacks = [
    {
      message: `Every website is built with three things working together: HTML creates the structure, CSS makes it beautiful, and JavaScript makes it interactive. You're using all three in your project right now!`,
      concept: 'HTML + CSS + JavaScript',
      steps: [
        'HTML = the skeleton (headings, paragraphs, buttons)',
        'CSS = the style (colors, fonts, spacing)',
        'JavaScript = the brain (clicks, logic, data)',
      ],
    },
    {
      message: `In React (the framework your project uses), pages are built from "components" — reusable pieces of UI. It's like building with LEGO blocks. Each component can be used many times with different content!`,
      concept: 'React Components',
      steps: [
        'A component is a function that returns UI code (JSX)',
        'Props let you pass data into a component from outside',
        'useState() stores data that can change when users interact',
      ],
    },
    {
      message: `Variables in programming are like labeled storage boxes. You put a value in, give it a name, and use that name anywhere you need the value. It keeps your code clean and avoids repeating yourself!`,
      concept: 'Variables in JavaScript',
      steps: [
        'const color = "#6366f1"  → a value that never changes',
        'let count = 0  → a value that can be updated',
        'Use clear names like "userScore" not just "x"',
      ],
    },
    {
      message: `Functions are reusable blocks of code! Instead of writing the same steps 10 times, you write a function once and call it whenever you need it. That's one of the most powerful ideas in all of programming!`,
      concept: 'Functions & Code Reuse',
      steps: [
        'function greet(name) { return "Hello " + name }',
        'Call it: greet("Alex")  → returns "Hello Alex"',
        'Arrow function: const greet = (name) => "Hello " + name',
      ],
    },
  ]

  const idx = Math.floor(Math.random() * fallbacks.length)
  return { ...fallbacks[idx], changes: [], newColor: undefined }
}
