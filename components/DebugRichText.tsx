import React from 'react'

interface DebugRichTextProps {
  content: any
  label?: string
}

export function DebugRichText({ content, label = 'Rich Text Content' }: DebugRichTextProps) {
  if (process.env.NODE_ENV !== 'development') {
    return null
  }

  return (
    <div className="mt-4 p-4 bg-yellow-100 border border-yellow-300 rounded-lg">
      <h4 className="font-semibold text-yellow-800 mb-2">Debug: {label}</h4>
      <pre className="text-xs text-yellow-700 overflow-auto max-h-40">
        {JSON.stringify(content, null, 2)}
      </pre>
    </div>
  )
}
