import { GeneratedCode } from '@/types'

export async function generateCode(prompt: string): Promise<GeneratedCode> {
  const response = await fetch('/api/generate-code', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt }),
  })

  if (!response.ok) {
    throw new Error(`Failed to generate code: ${response.statusText}`)
  }

  return response.json()
}

export function downloadFiles(files: GeneratedCode['files']) {
  files.forEach(file => {
    const element = document.createElement('a')
    const fileContent = new Blob([file.content], { type: 'text/plain' })
    element.href = URL.createObjectURL(fileContent)
    element.download = file.name
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  })
}

export class SpeechRecognitionService {
  private recognition: any = null
  private isSupported = false

  constructor() {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition
      this.recognition = new SpeechRecognition()
      this.recognition.continuous = true
      this.recognition.interimResults = true
      this.recognition.lang = 'en-US'
      this.isSupported = true
    }
  }

  isServiceSupported(): boolean {
    return this.isSupported
  }

  start(
    onResult: (transcript: string) => void,
    onError: (error: string) => void,
    onEnd: () => void
  ) {
    if (!this.recognition) {
      onError('Speech recognition is not supported in this browser')
      return
    }

    this.recognition.onresult = (event: any) => {
      let finalTranscript = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript
        }
      }
      if (finalTranscript) {
        onResult(finalTranscript)
      }
    }

    this.recognition.onerror = (event: any) => {
      onError(`Speech recognition error: ${event.error}`)
    }

    this.recognition.onend = onEnd

    this.recognition.start()
  }

  stop() {
    if (this.recognition) {
      this.recognition.stop()
    }
  }
}
