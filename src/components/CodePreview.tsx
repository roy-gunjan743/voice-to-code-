import React from 'react'

interface CodePreviewProps {
  files: {
    name: string
    content: string
    language: string
  }[]
  description: string
  type: string
}

export default function CodePreview({ files, description, type }: CodePreviewProps) {
  return (
    <div className="space-y-4">
      <div className="bg-blue-900/30 rounded-lg p-3">
        <h3 className="font-medium text-blue-200">{description}</h3>
        <p className="text-sm text-gray-400 mt-1">
          Type: {type} • {files.length} file(s)
        </p>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {files.map((file, index) => (
          <div key={index} className="bg-gray-900 rounded-lg">
            <div className="flex items-center justify-between p-3 border-b border-gray-700">
              <span className="font-medium text-green-400">{file.name}</span>
              <span className="text-xs text-gray-500 uppercase">{file.language}</span>
            </div>
            <pre className="p-4 text-sm overflow-x-auto">
              <code className="text-gray-300">{file.content}</code>
            </pre>
          </div>
        ))}
      </div>
    </div>
  )
}
