import React from 'react'
import { Mic, MicOff } from 'lucide-react'

interface VoiceInputProps {
  isListening: boolean
  transcript: string
  onToggleListening: () => void
  onClearTranscript: () => void
  onGenerateCode: () => void
  isGenerating: boolean
}

export default function VoiceInput({
  isListening,
  transcript,
  onToggleListening,
  onClearTranscript,
  onGenerateCode,
  isGenerating
}: VoiceInputProps) {
  return (
    <div className="bg-gray-800/50 rounded-xl p-6 backdrop-blur-sm border border-gray-700">
      <h2 className="text-xl font-semibold mb-4 flex items-center">
        <Mic className="h-5 w-5 mr-2 text-green-400" />
        Voice Input
      </h2>
      
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <button
            onClick={onToggleListening}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              isListening
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {isListening ? (
              <>
                <MicOff className="h-5 w-5" />
                <span>Stop Listening</span>
              </>
            ) : (
              <>
                <Mic className="h-5 w-5" />
                <span>Start Listening</span>
              </>
            )}
          </button>
          
          <button
            onClick={onClearTranscript}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
          >
            Clear
          </button>
        </div>

        <div className="bg-gray-900 rounded-lg p-4 min-h-[120px]">
          <h3 className="text-sm font-medium text-gray-400 mb-2">Transcript:</h3>
          <p className="text-gray-200">
            {transcript || 'Say something like: "Create a todo app with user authentication and a modern UI"'}
          </p>
        </div>

        <button
          onClick={onGenerateCode}
          disabled={!transcript.trim() || isGenerating}
          className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
        >
          <span>{isGenerating ? 'Generating...' : 'Generate Code'}</span>
        </button>
      </div>
    </div>
  )
}
