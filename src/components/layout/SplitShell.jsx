import { Outlet, useRouterState } from '@tanstack/react-router'
import { AnimatePresence, motion } from 'framer-motion'
import ChatSidebar from './ChatSidebar'

export default function SplitShell() {
  const pathname = useRouterState({ select: s => s.location.pathname })

  return (
    <div className="h-screen flex overflow-hidden bg-bg-primary">
      <ChatSidebar />
      <div className="flex-1 min-w-0 overflow-hidden flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2 } }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            className="flex-1 h-full flex flex-col"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
