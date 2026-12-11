import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rolldownOptions: {
      onLog(level, log, forward) {
        // This client-only app does not need server-component boundaries in these packages.
        if (log.code === 'MODULE_LEVEL_DIRECTIVE' &&
            /\/node_modules\/(react-router|lucide-react)\//.test(log.id ?? '') &&
            log.message.includes('"use client"')) return
        forward(level, log)
      },
    },
  },
})
