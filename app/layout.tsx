import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptVCS – Git-like Versioning for AI Prompt Libraries',
  description: 'Version control system for AI prompts with branching, merging, and rollback for prompt engineering teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="69db29e9-daaa-4e01-bdb7-59fcd3e5d3a5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-mono antialiased">
        {children}
      </body>
    </html>
  )
}
