/**
 * Builds a context string describing the current project state for the AI.
 * Sent with every follow-up chat message so the AI never loses track of the project.
 */
export function buildProjectContext(files, category, recentMessages = []) {
  const fileNames = Object.keys(files)

  let ctx = `PROJECT TYPE: ${category || 'Web App'}\n`
  ctx += `FILES: ${fileNames.join(', ')}\n\n`

  for (const name of fileNames) {
    const content = (files[name] || '').trim()
    ctx += `=== ${name} ===\n${content}\n\n`
  }

  // Include last few user↔AI exchanges for conversation continuity
  const relevant = recentMessages
    .filter((m) => m.type === 'user' || (m.type === 'ai' && m.subtype !== 'step'))
    .slice(-6)

  if (relevant.length > 0) {
    ctx += `RECENT CONVERSATION:\n`
    for (const msg of relevant) {
      const role = msg.type === 'user' ? 'Kid' : 'AI'
      ctx += `${role}: ${msg.content}\n`
    }
  }

  return ctx
}
