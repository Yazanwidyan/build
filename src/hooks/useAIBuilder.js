import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { applyPatches } from '../lib/aiPatchSystem.js'
import { generateProject, sendChatMessage } from '../services/aiService.js'
import useStore from '../store/useStore.js'

export function useAIBuilder() {
  const {
    files,
    selectedCategory,
    chatMessages,
    currentColor,
    setFiles,
    setAiStatus,
    createProject,
    startBuild,
    addChatMessage,
    setCurrentColor,
  } = useStore()
  const navigate = useNavigate()

  // ── Initial project build ─────────────────────────────────────

  const { mutate: build, isPending: isBuildPending } = useMutation({
    mutationFn: ({ prompt, category }) =>
      generateProject(
        prompt,
        category,
        (status, message, progress) => setAiStatus(status, message, progress),
        (msg) => addChatMessage(msg),
      ),

    onMutate: ({ prompt, category }) => {
      startBuild(category)
      addChatMessage({ id: Date.now(), type: 'user', content: prompt })
      navigate({ to: '/builder' })
    },

    onSuccess: (data) => {
      setFiles(data.files)
      createProject({
        name: data.name,
        prompt: data.prompt,
        category: data.category,
        files: Object.keys(data.files),
      })
      addChatMessage({
        id: Date.now(),
        type: 'ai',
        subtype: 'complete',
        title: '🎉 Your project is ready!',
        content: `All done! Your ${data.category || 'app'} is live in the preview. Ask me to make any changes — try "change the color to red" or ask me anything!`,
        concept: 'React Components',
        steps: [
          'Browse your files in the Files panel',
          'Click any file to view and edit the code',
          'Ask me to change anything — colors, text, layout!',
        ],
      })
    },

    onError: (err) => {
      setAiStatus('idle', '')
      toast.error('Build failed. Please try again.')
      console.error(err)
    },
  })

  // ── Follow-up chat message ────────────────────────────────────

  const { mutate: sendMessage, isPending: isChatPending } = useMutation({
    mutationFn: (userMessage) =>
      sendChatMessage(userMessage, files, selectedCategory, chatMessages, currentColor),

    onMutate: (userMessage) => {
      addChatMessage({ id: Date.now(), type: 'user', content: userMessage })
      setAiStatus('chatting', 'Thinking…', 0)
    },

    onSuccess: (result) => {
      const { message, concept, steps, changes, newColor } = result

      if (changes?.length > 0) {
        const updated = applyPatches(files, changes)
        setFiles(updated)
      }

      if (newColor) {
        setCurrentColor(newColor)
      }

      addChatMessage({
        id: Date.now(),
        type: 'ai',
        subtype: changes?.length > 0 ? 'change' : 'reply',
        content: message || 'Done!',
        concept: concept || null,
        steps: steps || [],
        changes: changes?.map((c) => ({ file: c.file, action: c.action, reason: c.reason })) || [],
      })

      setAiStatus('done', '', 0)
    },

    onError: (err) => {
      setAiStatus('done', '', 0)
      addChatMessage({
        id: Date.now(),
        type: 'ai',
        subtype: 'error',
        content: `Oops! Something went wrong. Please try again!`,
      })
      console.error(err)
    },
  })

  return {
    build,
    isPending: isBuildPending,
    sendMessage,
    isChatPending,
  }
}
