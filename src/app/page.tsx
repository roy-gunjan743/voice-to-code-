'use client'

import { useState, useRef, useEffect } from 'react'
import { Mic, MicOff, Code, Play, Download, Settings } from 'lucide-react'

interface GeneratedCode {
  type: 'frontend' | 'backend' | 'fullstack'
  files: {
    name: string
    content: string
    language: string
  }[]
  description: string
}

export default function Home() {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [generatedCode, setGeneratedCode] = useState<GeneratedCode | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string>('')
  const [speechSupported, setSpeechSupported] = useState<boolean>(false)
  const recognitionRef = useRef<any>(null)

  // Initialize speech recognition
  useEffect(() => {
    setError('')
    
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      
      if (SpeechRecognition) {
        setSpeechSupported(true)
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = true
        recognitionRef.current.interimResults = true
        recognitionRef.current.lang = 'en-US'

        recognitionRef.current.onresult = (event: any) => {
          let finalTranscript = ''
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript
            }
          }
          if (finalTranscript) {
            setTranscript(prev => prev + ' ' + finalTranscript.trim())
          }
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error)
          setError(`Speech recognition error: ${event.error}`)
          setIsListening(false)
        }

        recognitionRef.current.onend = () => {
          setIsListening(false)
        }
      } else {
        setSpeechSupported(false)
        setError('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.')
      }
    }
  }, [])

  const toggleListening = () => {
    if (!recognitionRef.current || !speechSupported) {
      setError('Speech recognition is not supported in this browser')
      return
    }

    setError('')
    
    if (isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    } else {
      try {
        recognitionRef.current.start()
        setIsListening(true)
      } catch (err) {
        setError('Failed to start speech recognition. Please try again.')
        setIsListening(false)
      }
    }
  }

  const generateCode = async () => {
    if (!transcript.trim()) {
      setError('Please provide a voice command first')
      return
    }

    setIsGenerating(true)
    setError('')
    
    try {
      const response = await fetch('/api/generate-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: transcript }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate code')
      }

      const result = await response.json()
      setGeneratedCode(result)
    } catch (error) {
      console.error('Error generating code:', error)
      setError(`Failed to generate code: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsGenerating(false)
    }
  }

  const clearTranscript = () => {
    setTranscript('')
    setGeneratedCode(null)
    setError('')
  }

  const downloadCode = () => {
    if (!generatedCode) return

    generatedCode.files.forEach(file => {
      const element = document.createElement('a')
      const fileContent = new Blob([file.content], { type: 'text/plain' })
      element.href = URL.createObjectURL(fileContent)
      element.download = file.name
      document.body.appendChild(element)
      element.click()
      document.body.removeChild(element)
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white">
      {/* Header */}
      <header className="p-6 border-b border-gray-700">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Code className="h-8 w-8 text-blue-400" />
            <h1 className="text-2xl font-bold">Voice-to-Code IDE</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Voice Input Section */}
          <div className="bg-gray-800/50 rounded-xl p-6 backdrop-blur-sm border border-gray-700">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Mic className="h-5 w-5 mr-2 text-green-400" />
              Voice Input
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleListening}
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
                  onClick={clearTranscript}
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                >
                  Clear
                </button>
              </div>

              {/* Error Display */}
              {error && (
                <div className="bg-red-900/30 border border-red-700 rounded-lg p-3">
                  <p className="text-red-200 text-sm">{error}</p>
                </div>
              )}

              {/* Browser Support Info */}
              {!speechSupported && (
                <div className="bg-yellow-900/30 border border-yellow-700 rounded-lg p-3">
                  <p className="text-yellow-200 text-sm">
                    Speech recognition requires Chrome, Edge, or Safari browser. 
                    You can still type your request manually.
                  </p>
                </div>
              )}

              <div className="bg-gray-900 rounded-lg p-4 min-h-[120px]">
                <h3 className="text-sm font-medium text-gray-400 mb-2">Transcript:</h3>
                <p className="text-gray-200">
                  {transcript || 'Say something like: "Create a todo app with user authentication and a modern UI"'}
                </p>
              </div>

              {/* Manual Input Option */}
              <div className="bg-gray-900 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-400 mb-2">Or type manually:</h3>
                <textarea
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="Describe your app idea here..."
                  className="w-full bg-gray-800 text-gray-200 rounded border border-gray-600 p-2 text-sm resize-none"
                  rows={3}
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={generateCode}
                  disabled={!transcript.trim() || isGenerating}
                  className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
                >
                  <Play className="h-5 w-5" />
                  <span>{isGenerating ? 'Generating...' : 'Generate Code'}</span>
                </button>
                
                <button
                  onClick={() => {
                    setTranscript("Create a simple todo app with add, delete, and mark complete functionality")
                    setTimeout(() => generateCode(), 100)
                  }}
                  disabled={isGenerating}
                  className="px-4 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors text-sm"
                >
                  Test
                </button>
              </div>
            </div>
          </div>

          {/* Code Output Section */}
          <div className="bg-gray-800/50 rounded-xl p-6 backdrop-blur-sm border border-gray-700">
            <h2 className="text-xl font-semibold mb-4 flex items-center justify-between">
              <span className="flex items-center">
                <Code className="h-5 w-5 mr-2 text-blue-400" />
                Generated Code
              </span>
              {generatedCode && (
                <button
                  onClick={downloadCode}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </button>
              )}
            </h2>

            {generatedCode ? (
              <div className="space-y-4">
                <div className="bg-blue-900/30 rounded-lg p-3">
                  <h3 className="font-medium text-blue-200">{generatedCode.description}</h3>
                  <p className="text-sm text-gray-400 mt-1">
                    Type: {generatedCode.type} • {generatedCode.files.length} file(s)
                  </p>
                </div>

                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {generatedCode.files.map((file, index) => (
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
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-500">
                <div className="text-center">
                  <Code className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Generated code will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800/30 rounded-xl p-6 text-center">
            <Mic className="h-12 w-12 mx-auto mb-4 text-green-400" />
            <h3 className="text-lg font-semibold mb-2">Voice Recognition</h3>
            <p className="text-gray-400">
              Speak naturally to describe your app idea and requirements
            </p>
          </div>

          <div className="bg-gray-800/30 rounded-xl p-6 text-center">
            <Code className="h-12 w-12 mx-auto mb-4 text-blue-400" />
            <h3 className="text-lg font-semibold mb-2">AI Code Generation</h3>
            <p className="text-gray-400">
              Advanced AI generates complete applications with frontend and backend
            </p>
          </div>

          <div className="bg-gray-800/30 rounded-xl p-6 text-center">
            <Download className="h-12 w-12 mx-auto mb-4 text-purple-400" />
            <h3 className="text-lg font-semibold mb-2">Instant Download</h3>
            <p className="text-gray-400">
              Download your generated code as ready-to-deploy files
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
