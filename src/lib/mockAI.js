import { delay, generateId } from './utils'
import { getTemplate } from './templates'

// ─── Conversation Flows ───────────────────────────────────────────────────────

const FLOWS = {
  game: [
    {
      id: 'name',
      message: "Nice! What should we call your game?",
      quickReplies: ['Catch the Star', 'Space Shooter', 'Rainbow Race', 'Surprise me!'],
    },
    {
      id: 'vibe',
      message: "Love it! What's the vibe?",
      quickReplies: ['Dark & cool', 'Bright & fun', 'Neon glow', 'Surprise me!'],
    },
  ],
  website: [
    {
      id: 'purpose',
      message: "Cool! What's your site going to be about?",
      quickReplies: ['About me', 'My hobbies', 'My projects', 'Something awesome'],
    },
    {
      id: 'theme',
      message: "What color theme do you like?",
      quickReplies: ['Purple & dark', 'Bright & colorful', 'Clean & minimal', 'Surprise me!'],
    },
  ],
  art: [
    {
      id: 'artType',
      message: "Let's make art! What kind?",
      quickReplies: ['Free drawing', 'Particle effects', 'Auto-generate', 'Surprise me!'],
    },
    {
      id: 'palette',
      message: "What colors do you love?",
      quickReplies: ['Rainbow!', 'Cool blues', 'Neon brights', 'All of them!'],
    },
  ],
}

// ─── Element Explanations ─────────────────────────────────────────────────────

const ELEMENT_EXPLANATIONS = {
  CANVAS: {
    emoji: '🖼️',
    title: 'The Canvas Element',
    body: 'This is where all the magic happens! It\'s like a blank whiteboard that JavaScript can draw on.',
    code: '<canvas id="game" width="480" height="400"></canvas>',
    tip: 'Change width and height to make it bigger or smaller.',
  },
  BUTTON: {
    emoji: '🔘',
    title: 'A Button',
    body: 'Buttons do things when you click them! You can change what they say and what they do.',
    code: '<button onclick="doSomething()">Click Me!</button>',
    tip: 'Change the text between the tags to give it a new label.',
  },
  H1: {
    emoji: '📝',
    title: 'A Big Heading (h1)',
    body: 'The h1 tag makes the biggest title on the page. Like the title of a book.',
    code: '<h1>My Awesome Title</h1>',
    tip: 'h1 is the biggest. h2 is smaller. h3 is even smaller.',
  },
  DIV: {
    emoji: '📦',
    title: 'A Container (div)',
    body: 'Divs are invisible boxes that hold other things. They help organize your page.',
    code: '<div class="card">\n  <!-- stuff goes here -->\n</div>',
    tip: 'Use CSS to give divs colors, borders, and shapes.',
  },
  P: {
    emoji: '💬',
    title: 'A Paragraph (p)',
    body: 'The p tag holds normal text — like a sentence or description.',
    code: '<p>This is some text on my page.</p>',
    tip: 'You can change the font-size in CSS to make it bigger.',
  },
  SCRIPT: {
    emoji: '⚡',
    title: 'JavaScript Code',
    body: 'This is where the game logic lives! JavaScript makes things move and react.',
    code: '<script>\n  // Your code here\n</script>',
    tip: 'Variables, loops, and functions all go inside script tags.',
  },
  STYLE: {
    emoji: '🎨',
    title: 'CSS Styles',
    body: 'CSS controls how everything looks — colors, sizes, fonts, and animations.',
    code: '<style>\n  body { background: blue; }\n</style>',
    tip: 'Try changing a color or adding a border-radius!',
  },
  default: {
    emoji: '🔍',
    title: 'HTML Element',
    body: 'Every piece of your project is made of HTML elements. Each one has a purpose!',
    code: '<element>content</element>',
    tip: 'Click different parts of your project to learn about them.',
  },
}

// ─── Editor AI Responses ──────────────────────────────────────────────────────

const EDITOR_RESPONSES = {
  explain: [
    "This section controls how the game looks on screen.",
    "These lines set up the canvas — your game's drawing board.",
    "This is the game loop — it runs 60 times per second to animate everything.",
    "These lines handle keyboard input so you can control the player.",
  ],
  encourage: [
    "Nice change! You're getting it.",
    "That worked. See how simple that was?",
    "Exactly right. You're thinking like a developer.",
    "Good instinct! That's the right thing to change.",
  ],
  suggest: [
    "Want to try changing the color next?",
    "Try tweaking the speed number — make it bigger or smaller.",
    "What if you added another item to the list?",
    "You could change the background color to see a big difference.",
  ],
}

// ─── Color Palettes ───────────────────────────────────────────────────────────

const COLOR_REPLACEMENTS = {
  blue:   { primary: '#3b82f6', secondary: '#1d4ed8', bg: '#eff6ff', dark: '#1e3a5f', gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' },
  red:    { primary: '#ef4444', secondary: '#dc2626', bg: '#fef2f2', dark: '#3f1515', gradient: 'linear-gradient(135deg, #ef4444, #dc2626)' },
  green:  { primary: '#22c55e', secondary: '#16a34a', bg: '#f0fdf4', dark: '#1a3a1a', gradient: 'linear-gradient(135deg, #22c55e, #16a34a)' },
  purple: { primary: '#a855f7', secondary: '#7c3aed', bg: '#faf5ff', dark: '#2d1a3f', gradient: 'linear-gradient(135deg, #a855f7, #7c3aed)' },
  pink:   { primary: '#ec4899', secondary: '#db2777', bg: '#fdf2f8', dark: '#3f1a2d', gradient: 'linear-gradient(135deg, #ec4899, #db2777)' },
  orange: { primary: '#f97316', secondary: '#ea580c', bg: '#fff7ed', dark: '#3f2a0a', gradient: 'linear-gradient(135deg, #f97316, #ea580c)' },
  yellow: { primary: '#eab308', secondary: '#ca8a04', bg: '#fefce8', dark: '#3f3a0a', gradient: 'linear-gradient(135deg, #eab308, #ca8a04)' },
  cyan:   { primary: '#06b6d4', secondary: '#0891b2', bg: '#ecfeff', dark: '#0a2a3f', gradient: 'linear-gradient(135deg, #06b6d4, #0891b2)' },
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function applyColorToCode(code, colorName) {
  const palette = COLOR_REPLACEMENTS[colorName]
  if (!palette) return code

  let updated = code
  // Replace common color patterns
  const hexPattern = /#[0-9a-fA-F]{3,6}/g
  let changed = false

  // Strategy: replace gradient backgrounds
  updated = updated.replace(
    /linear-gradient\(135deg,\s*#[0-9a-fA-F]{3,6},\s*#[0-9a-fA-F]{3,6}\)/g,
    () => { changed = true; return palette.gradient }
  )

  return updated
}

function applyDarkMode(code) {
  return code
    .replace(/background:\s*#f[0-9a-fA-F]{5}/gi, 'background: #0d0d1a')
    .replace(/background:\s*#fff/gi, 'background: #0d0d1a')
    .replace(/background:\s*white/gi, 'background: #1a1a2e')
    .replace(/color:\s*#1a1a2e/gi, 'color: #f1f5f9')
    .replace(/color:\s*#333/gi, 'color: #e2e8f0')
    .replace(/color:\s*#555/gi, 'color: #94a3b8')
}

function applyLightMode(code) {
  return code
    .replace(/background:\s*#0d0d1a/gi, 'background: #f8f9ff')
    .replace(/background:\s*#0f0f1a/gi, 'background: #f0f4ff')
    .replace(/background:\s*#1a1a2e/gi, 'background: white')
    .replace(/color:\s*white/gi, 'color: #1a1a2e')
    .replace(/color:\s*#f1f5f9/gi, 'color: #1a1a2e')
}

function applySpeedChange(code, faster) {
  const mult = faster ? 1.5 : 0.7
  return code.replace(/speed\s*[:=]\s*(\d+(?:\.\d+)?)/gi, (m, n) => {
    return m.replace(n, Math.round(parseFloat(n) * mult * 10) / 10)
  })
}

function applyTitleChange(code, newTitle) {
  return code
    .replace(/<title>[^<]*<\/title>/i, `<title>${newTitle}</title>`)
    .replace(/(<h1[^>]*>)[^<]*(<\/h1>)/i, `$1${newTitle}$2`)
}

// ─── Determine style from answers ─────────────────────────────────────────────

function resolveStyle(type, answers) {
  const vibe = Object.values(answers).join(' ').toLowerCase()
  if (vibe.includes('bright') || vibe.includes('fun') || vibe.includes('colorful') || vibe.includes('rainbow')) {
    return 'colorful'
  }
  if (vibe.includes('surprise') || vibe.includes('neon') || vibe.includes('dark') || vibe.includes('cool')) {
    return 'surprise'
  }
  return 'simple'
}

// ─── Public Mock AI API ───────────────────────────────────────────────────────

let _convState = { type: null, style: null, hasCodedBefore: false, answers: {}, step: 0 }

export const mockAI = {
  initConversation(type, style, hasCodedBefore) {
    _convState = { type, style, hasCodedBefore, answers: {}, step: 0 }
  },

  async getOpeningMessage() {
    await delay(600 + Math.random() * 400)
    const intros = {
      game:    "Let's build your game! I just need to ask a couple of quick things.",
      website: "A website — nice choice! Let me ask a few quick questions to get started.",
      art:     "Art time! Let me figure out exactly what to make for you.",
    }
    return {
      id: generateId(),
      role: 'ai',
      content: intros[_convState.type] || "Let's build something! A quick question first.",
      quickReplies: null,
    }
  },

  async getNextQuestion() {
    await delay(700 + Math.random() * 500)
    const flows = FLOWS[_convState.type] || []
    const step = _convState.step
    if (step >= flows.length) return null
    const q = flows[step]
    _convState.step++
    return {
      id: generateId(),
      role: 'ai',
      content: q.message,
      quickReplies: q.quickReplies,
    }
  },

  async processUserAnswer(answer) {
    const flows = FLOWS[_convState.type] || []
    const prevStep = _convState.step - 1
    if (prevStep >= 0 && prevStep < flows.length) {
      _convState.answers[flows[prevStep].id] = answer
    }
    await delay(300 + Math.random() * 300)
    const isLast = _convState.step >= flows.length
    if (isLast) {
      return {
        id: generateId(),
        role: 'ai',
        content: "Got it! Give me a moment — I'm building your project right now.",
        quickReplies: null,
        isReady: true,
      }
    }
    return this.getNextQuestion()
  },

  async generateProject() {
    await delay(2200 + Math.random() * 800)
    const style = resolveStyle(_convState.type, _convState.answers)
    const template = getTemplate(_convState.type, style)
    return { ...template, type: _convState.type, style }
  },

  async editCode(instruction, currentCode) {
    await delay(900 + Math.random() * 600)
    const lower = instruction.toLowerCase()

    let updatedCode = currentCode
    let aiMessage = "Done! I updated your project."

    // Color changes
    const colorMatch = Object.keys(COLOR_REPLACEMENTS).find(c => lower.includes(c))
    if (colorMatch) {
      updatedCode = applyColorToCode(currentCode, colorMatch)
      aiMessage = `Done! I changed it to ${colorMatch}.`
    } else if (lower.includes('dark') || lower.includes('night') || lower.includes('black')) {
      updatedCode = applyDarkMode(currentCode)
      aiMessage = "Dark mode enabled! Looks sleek."
    } else if (lower.includes('light') || lower.includes('white') || lower.includes('bright')) {
      updatedCode = applyLightMode(currentCode)
      aiMessage = "Switched to light mode. Nice and clean."
    } else if (lower.includes('fast') || lower.includes('speed up') || lower.includes('quicker')) {
      updatedCode = applySpeedChange(currentCode, true)
      aiMessage = "Sped things up! Try playing now."
    } else if (lower.includes('slow') || lower.includes('easier')) {
      updatedCode = applySpeedChange(currentCode, false)
      aiMessage = "Slowed it down — should be easier now."
    } else if ((lower.includes('title') || lower.includes('name') || lower.includes('heading')) && lower.includes('to ')) {
      const titleMatch = lower.match(/(?:title|name|heading)\s+to\s+(.+)/i)
      if (titleMatch) {
        const newTitle = titleMatch[1].trim().replace(/['"]/g, '')
        updatedCode = applyTitleChange(currentCode, newTitle)
        aiMessage = `Changed the title to "${newTitle}"!`
      }
    } else {
      aiMessage = "I'm not quite sure how to do that automatically yet — try editing the code directly. I can explain anything!"
    }

    const changed = updatedCode !== currentCode
    return {
      code: updatedCode,
      message: changed ? aiMessage : "Hmm, I couldn't find exactly what to change. Try being more specific or edit the code directly.",
      changed,
    }
  },

  async explainElement(tagName) {
    await delay(400 + Math.random() * 300)
    return ELEMENT_EXPLANATIONS[tagName.toUpperCase()] || ELEMENT_EXPLANATIONS.default
  },

  async getEditorSuggestion(context) {
    await delay(500 + Math.random() * 300)
    return pickRandom([...EDITOR_RESPONSES.encourage, ...EDITOR_RESPONSES.suggest])
  },

  async explainCode(selectedCode) {
    await delay(600 + Math.random() * 400)
    if (selectedCode.includes('background')) return "This controls the background color. Change the color value to switch it up!"
    if (selectedCode.includes('font-size')) return "This sets how big the text is. Try changing the number!"
    if (selectedCode.includes('border-radius')) return "This rounds the corners. The bigger the number, the rounder!"
    if (selectedCode.includes('canvas')) return "This creates the game canvas — the area where everything is drawn."
    if (selectedCode.includes('function')) return "This is a function — a named block of code that runs when called."
    if (selectedCode.includes('color')) return "This is a CSS color property. You can use names like 'blue' or hex codes like '#3b82f6'."
    return "This is part of the code that makes your project work. Select a specific line to get a better explanation."
  },

  getLearningLessons() {
    return [
      {
        id: 'html-intro',
        title: 'What is HTML?',
        emoji: '📄',
        content: "HTML is the skeleton of every webpage. It uses **tags** like `<h1>`, `<p>`, and `<div>` to describe what things are.",
        task: "Find the `<h1>` tag in your code and change the title text.",
        taskHint: "Look for `<h1>` near the top of your code.",
        xpReward: 20,
      },
      {
        id: 'css-intro',
        title: 'Styling with CSS',
        emoji: '🎨',
        content: "CSS is what makes things look beautiful. You can change **colors**, **sizes**, **fonts**, and even **animations**.",
        task: "Find a `background:` property and change its color.",
        taskHint: "Search for `background:` in the `<style>` section.",
        xpReward: 25,
      },
      {
        id: 'js-intro',
        title: 'Making Things Move',
        emoji: '⚡',
        content: "JavaScript makes things **interactive**. It handles clicks, movement, animations, and game logic.",
        task: "Find a `speed` variable and change its number.",
        taskHint: "Look for `speed =` or `speed:` in the `<script>` section.",
        xpReward: 30,
      },
      {
        id: 'first-change',
        title: 'Your First Real Edit',
        emoji: '✏️',
        content: "Let's make something yours! Editing code is like editing a recipe — change one thing at a time.",
        task: "Add your name to the page somewhere in the HTML.",
        taskHint: "Find a `<h1>` or `<p>` tag and add your name!",
        xpReward: 35,
      },
      {
        id: 'remix',
        title: 'Remixing is Coding',
        emoji: '🔀',
        content: "Great coders remix other people's code. It's not cheating — it's how you learn! Change things and see what breaks.",
        task: "Make one thing completely different from the original.",
        taskHint: "Change a color, a title, a number — anything!",
        xpReward: 50,
      },
    ]
  },

  getChallenges() {
    return [
      {
        id: 'change-title',
        title: 'Title Change',
        emoji: '📝',
        description: 'Change the main title (h1) to your name.',
        hint: 'Find <h1> in the code. Change the text between the tags.',
        xpReward: 30,
        difficulty: 'Easy',
      },
      {
        id: 'change-bg',
        title: 'Background Swap',
        emoji: '🎨',
        description: 'Change the background color to something new.',
        hint: 'Find "background:" in the CSS. Try "background: #3b82f6" for blue.',
        xpReward: 40,
        difficulty: 'Easy',
      },
      {
        id: 'speed-change',
        title: 'Speed Demon',
        emoji: '⚡',
        description: 'Make the game twice as fast.',
        hint: 'Find a "speed" variable and double its number.',
        xpReward: 50,
        difficulty: 'Medium',
      },
      {
        id: 'add-skill',
        title: 'New Skill',
        emoji: '🌟',
        description: 'Add a new item to any list in your project.',
        hint: 'Find a <span class="skill"> and copy-paste it with a new name.',
        xpReward: 60,
        difficulty: 'Medium',
      },
      {
        id: 'font-change',
        title: 'Font Explorer',
        emoji: '🔤',
        description: 'Change the font-size of the title to 4rem.',
        hint: 'Find "font-size" near h1 in the CSS and change the number.',
        xpReward: 40,
        difficulty: 'Easy',
      },
    ]
  },
}
