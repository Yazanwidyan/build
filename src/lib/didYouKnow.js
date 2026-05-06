export const DID_YOU_KNOW_TIPS = [
  {
    id: 1,
    category: 'CSS',
    emoji: '🌊',
    title: 'CSS = Cascading Style Sheets',
    content:
      '"Cascading" means styles flow from parent to child. If you set a color on a parent element, all children inherit it — unless you override them with a more specific rule.',
    code: `/* Parent styles "cascade" to children */
.parent {
  color: purple;
  font-size: 16px;
}
/* A <p> inside .parent is automatically purple */`,
  },
  {
    id: 2,
    category: 'CSS',
    emoji: '📦',
    title: 'Every Element is a Box',
    content:
      'The CSS Box Model says every HTML element is a rectangle. It has: content in the middle, then padding, then a border, then margin on the outside. Understanding this makes layout click!',
    code: `.card {
  padding: 16px;    /* inside space */
  border: 2px solid #6366f1;
  margin: 8px;      /* outside space */
  border-radius: 8px; /* rounded corners */
}`,
  },
  {
    id: 3,
    category: 'CSS',
    emoji: '🎨',
    title: 'Hex Colors Use Light Mixing',
    content:
      'Hex color codes mix Red, Green, and Blue light. #ff0000 is pure red, #00ff00 is pure green, #0000ff is pure blue. Mixing all three at max (#ffffff) gives white. Zero of all gives black (#000000).',
    code: `color: #ff0000;   /* red */
color: #00ff00;   /* green */
color: #0000ff;   /* blue */
color: #6366f1;   /* indigo — a mix! */
color: rgb(99, 102, 241); /* same color, different format */`,
  },
  {
    id: 4,
    category: 'CSS',
    emoji: '🏋️',
    title: 'Flexbox Makes Layouts Easy',
    content:
      'Flexbox is a CSS layout mode that lets you arrange elements in rows or columns. It handles spacing automatically and makes centering things trivially easy — something that used to be surprisingly hard!',
    code: `.container {
  display: flex;
  justify-content: center;  /* horizontal */
  align-items: center;      /* vertical */
  gap: 16px;                /* space between children */
}`,
  },
  {
    id: 5,
    category: 'CSS',
    emoji: '✨',
    title: 'CSS Transitions Add Life',
    content:
      'CSS transitions smoothly animate changes between two states. Instead of instantly jumping from red to blue, you can smoothly morph over 0.3 seconds. This makes UI feel polished and professional!',
    code: `.button {
  background: #6366f1;
  transition: background 0.3s ease;
}
.button:hover {
  background: #4f46e5; /* smooth change on hover */
}`,
  },
  {
    id: 6,
    category: 'CSS',
    emoji: '📐',
    title: 'CSS Units: px vs rem vs %',
    content:
      '"px" is an absolute pixel size. "rem" is relative to the root font size (usually 16px), so 1rem = 16px. "%" is relative to the parent. Using rem and % makes your design adapt to different screen sizes.',
    code: `h1 { font-size: 2rem; }    /* 32px by default */
p  { font-size: 1rem; }    /* 16px by default */
.box { width: 50%; }       /* half the parent width */
.hero { height: 100vh; }   /* full viewport height */`,
  },
  {
    id: 7,
    category: 'CSS',
    emoji: '🪄',
    title: 'CSS Variables (Custom Properties)',
    content:
      'You can define reusable values in CSS using variables. Change the variable in one place and it updates everywhere it\'s used. Perfect for colors and spacing used throughout a design system.',
    code: `:root {
  --primary: #6366f1;
  --radius: 8px;
}

.button {
  background: var(--primary);
  border-radius: var(--radius);
}`,
  },
  {
    id: 8,
    category: 'CSS',
    emoji: '📱',
    title: 'Media Queries = Responsive Design',
    content:
      'Media queries let you apply different CSS based on screen size. This is how websites look great on both a tiny phone and a huge desktop monitor — the same HTML, but different styles!',
    code: `/* Default: desktop styles */
.card { font-size: 18px; }

/* Small screens (phones) */
@media (max-width: 768px) {
  .card { font-size: 14px; }
}`,
  },
  {
    id: 9,
    category: 'Web Dev',
    emoji: '🏗️',
    title: 'HTML is the Structure',
    content:
      'HTML (HyperText Markup Language) is the skeleton of every webpage. Tags like <h1>, <p>, <button>, and <div> define what each piece of content IS — not how it looks. That\'s CSS\'s job!',
    code: `<h1>Page Title</h1>
<p>A paragraph of text.</p>
<button>Click Me</button>
<img src="photo.jpg" alt="A photo" />`,
  },
  {
    id: 10,
    category: 'Web Dev',
    emoji: '⚡',
    title: 'JavaScript Makes Pages Interactive',
    content:
      'JavaScript (JS) is the only programming language that runs natively in web browsers. It lets you respond to clicks, update the page without refreshing, fetch data from servers, and build entire applications!',
    code: `// Run code when a button is clicked
document.getElementById('btn').addEventListener('click', () => {
  alert('Hello from JavaScript!')
})`,
  },
  {
    id: 11,
    category: 'React',
    emoji: '⚛️',
    title: 'React Components are Like LEGO Bricks',
    content:
      'React breaks your UI into reusable "components" — small, self-contained pieces. A Button component, a Card component, a Navbar component. Build them once, use them everywhere, and update them in one place!',
    code: `// A reusable Button component
function Button({ label, onClick }) {
  return (
    <button onClick={onClick} className="btn">
      {label}
    </button>
  )
}

// Use it anywhere!
<Button label="Save" onClick={handleSave} />`,
  },
  {
    id: 12,
    category: 'React',
    emoji: '🔄',
    title: 'useState: Remember Things in React',
    content:
      'useState is how React components remember information that can change. It\'s like a labeled box in your component. When you update the state, React automatically re-renders the UI to reflect the change!',
    code: `import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0) // starts at 0

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  )
}`,
  },
  {
    id: 13,
    category: 'Web Dev',
    emoji: '🌐',
    title: 'How the Web Actually Works',
    content:
      'When you visit a website, your browser sends a request to a server. The server replies with HTML, CSS, and JavaScript files. Your browser reads those files and draws the page on your screen. It all happens in milliseconds!',
    code: `1. Browser → Server: "Give me example.com"
2. Server → Browser: HTML + CSS + JS files
3. Browser: "Let me build this page..."
4. You see the website! 🎉

This is called the request-response cycle.`,
  },
  {
    id: 14,
    category: 'Code',
    emoji: '🔑',
    title: 'Variables: Named Storage Boxes',
    content:
      'Variables store values and give them names. Use "const" for values that never change, and "let" for values that can be updated. Always use descriptive names — "userName" is much better than "x"!',
    code: `const siteName = "HelloBuildIt"  // never changes
let score = 0                     // can be updated

score = score + 10  // update the variable
console.log(score)  // prints: 10`,
  },
  {
    id: 15,
    category: 'Code',
    emoji: '🔁',
    title: 'Loops: Do Things Many Times',
    content:
      'A loop runs a block of code repeatedly. Instead of writing the same line 100 times, you write a loop. JavaScript has "for" loops, "while" loops, and array methods like .map() and .forEach().',
    code: `// Loop 5 times
for (let i = 0; i < 5; i++) {
  console.log("Step " + i)
}

// Loop over an array (very common in React!)
const items = ["Apple", "Banana", "Cherry"]
items.map(item => <li>{item}</li>)`,
  },
  {
    id: 16,
    category: 'Code',
    emoji: '🧩',
    title: 'Functions: Reusable Code Blocks',
    content:
      'Functions are named blocks of code you can run (call) whenever needed. They can take inputs (parameters) and return outputs. The idea: write it once, use it many times, and give it a clear name!',
    code: `// Define a function
function add(a, b) {
  return a + b
}

// Call it
add(3, 4)   // returns 7
add(10, 20) // returns 30

// Arrow function (same thing, shorter)
const add = (a, b) => a + b`,
  },
  {
    id: 17,
    category: 'CSS',
    emoji: '🎭',
    title: 'CSS Selectors Target Elements',
    content:
      'CSS selectors tell the browser which elements to style. You can target by tag name, class, ID, or relationships. The more specific the selector, the higher its "specificity" — which determines which rule wins when two rules conflict.',
    code: `h1 { color: red; }          /* all h1 tags */
.card { padding: 16px; }    /* elements with class="card" */
#logo { width: 100px; }     /* the element with id="logo" */
.card h2 { font-size: 1.2rem; } /* h2 inside .card */`,
  },
  {
    id: 18,
    category: 'Web Dev',
    emoji: '🗄️',
    title: 'APIs: How Apps Talk to Each Other',
    content:
      'An API (Application Programming Interface) lets two programs exchange data. When a weather app shows today\'s forecast, it\'s using an API to ask a weather server for data. APIs are everywhere in modern software!',
    code: `// Fetch data from an API
const response = await fetch('https://api.weather.com/today')
const data = await response.json()
console.log(data.temperature) // e.g., "22°C"`,
  },
]
