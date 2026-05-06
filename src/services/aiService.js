import { getTemplate } from '../lib/templates.js'
import { processStaticResponse } from '../lib/staticResponses.js'
import { delay } from '../lib/utils.js'

function getBuildSteps(category) {
  const kind =
    category === 'Mobile App' ? 'mobile app' : category === 'Game' ? 'game' : 'website'
  return [
    {
      title: `Planning your ${kind} ✏️`,
      content: `Awesome idea! I've mapped out the plan:\n\n• Layout and structure\n• Interactive features\n• Colors, fonts & style\n• Data and state flow\n\nLet's build it! 🚀`,
      duration: 1200,
      progress: 18,
    },
    {
      title: 'Designing the UI layout 🎨',
      content: `Sketching where everything lives — navigation, content areas, and interactive zones.`,
      duration: 1400,
      progress: 36,
    },
    {
      title: 'Building the components 🧱',
      content: `Writing React components — buttons, cards, inputs, and all the building blocks.`,
      duration: 1300,
      progress: 55,
    },
    {
      title: 'Adding interactivity & logic 🧠',
      content: `Wiring up click events, state changes, and dynamic behaviour. This is the app's "brain"!`,
      duration: 1100,
      progress: 72,
    },
    {
      title: 'Polishing styles & animations ✨',
      content: `Applying finishing touches — transitions, hover effects, colours, and spacing.`,
      duration: 900,
      progress: 88,
    },
    {
      title: 'Packaging your project 📦',
      content: `Putting it all into clean, organised files. Preview loading in just a moment!`,
      duration: 700,
      progress: 96,
    },
  ]
}

export async function generateProject(prompt, category, onStep, onChatMessage) {
  const steps = getBuildSteps(category)

  for (let i = 0; i < steps.length; i++) {
    const { title, content, duration, progress } = steps[i]
    onStep('generating', title, progress)
    onChatMessage({ id: Date.now() + i, type: 'ai', subtype: 'step', title, content })
    await delay(duration)
  }

  onStep('creating', 'Loading your project…', 98)
  await delay(400)

  const files = getTemplate(category, prompt)

  onStep('done', 'Build complete!', 100)

  return {
    files,
    entry: 'index.jsx',
    name: inferName(prompt, category),
    category,
    prompt,
  }
}

export function sendChatMessage(userMessage, currentFiles, _category, _recentMessages, currentColor) {
  return Promise.resolve(processStaticResponse(userMessage, currentFiles, currentColor))
}

function inferName(prompt, category) {
  if (!prompt) return `My ${category || 'App'}`
  return prompt
    .trim()
    .split(/\s+/)
    .slice(0, 4)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(' ')
}
