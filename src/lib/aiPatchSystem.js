/**
 * Parses the AI's JSON response text into a structured patch object.
 * Handles cases where the AI wraps JSON in markdown code fences.
 */
export function parseAIResponse(text) {
  // Strip markdown code fences if present
  let clean = text.trim()
  clean = clean.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/, '')

  try {
    return JSON.parse(clean)
  } catch {
    // Try to find the outermost JSON object
    const match = clean.match(/\{[\s\S]*\}/)
    if (match) {
      try {
        return JSON.parse(match[0])
      } catch {}
    }
  }

  // Fallback: treat the whole text as a plain message
  return {
    message: text,
    concept: null,
    steps: [],
    changes: [],
  }
}

/**
 * Applies a list of file-level changes to the current file map.
 * Returns a new file map (immutable, original untouched).
 */
export function applyPatches(currentFiles, changes = []) {
  const next = { ...currentFiles }

  for (const change of changes) {
    const { file, action, content } = change
    if (!file) continue

    if (action === 'add' || action === 'modify') {
      next[file] = content ?? ''
    } else if (action === 'delete') {
      delete next[file]
    } else if (action === 'replace') {
      // 'replace' is an alias for modify
      next[file] = content ?? ''
    }
  }

  return next
}
