export interface GeneratedCode {
  type: 'frontend' | 'backend' | 'fullstack'
  files: {
    name: string
    content: string
    language: string
  }[]
  description: string
}

export interface VoiceRecognitionResult {
  transcript: string
  confidence: number
  isFinal: boolean
}

export const EXAMPLE_PROMPTS = [
  "Create a todo app with user authentication",
  "Build a weather app with location detection", 
  "Make a chat application with real-time messaging",
  "Create a blog with admin panel and comments",
  "Build an e-commerce site with shopping cart",
  "Create a recipe sharing app",
  "Build a task management dashboard",
  "Make a social media feed",
  "Create a music player app",
  "Build a photo gallery with filters"
]

export const SUPPORTED_LANGUAGES = [
  'javascript',
  'typescript', 
  'html',
  'css',
  'python',
  'react',
  'vue',
  'angular',
  'nodejs',
  'express',
  'fastapi',
  'django'
]
