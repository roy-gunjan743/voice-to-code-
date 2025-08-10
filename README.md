# Voice-to-Code IDE

🗣️ **An AI-powered IDE that converts voice commands into working applications**

## Features

- **Voice Recognition**: Speak naturally to describe your app requirements
- **AI Code Generation**: Advanced AI generates complete applications with frontend and backend
- **Multiple Frameworks**: Supports React, Next.js, Express, FastAPI, and more
- **Instant Download**: Get your generated code as ready-to-deploy files
- **Modern UI**: Beautiful, responsive interface built with Tailwind CSS

## Quick Start

1. **Clone and Setup**
   ```bash
   npm install
   ```

2. **Environment Configuration**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## How to Use

1. **Click "Start Listening"** to begin voice input
2. **Speak your app idea** - e.g., "Create a todo app with user authentication and a modern UI"
3. **Click "Generate Code"** to create your application
4. **Download the files** and deploy your app!

## Example Voice Commands

- "Create a todo app with user authentication"
- "Build a weather app with location detection"
- "Make a chat application with real-time messaging"
- "Create a blog with admin panel and comments"
- "Build an e-commerce site with shopping cart"

## Technology Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenAI GPT-4
- **Voice**: Web Speech API
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── generate-code/
│   │       └── route.ts          # OpenAI integration
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Main application
├── components/                    # Reusable components
└── utils/                         # Utility functions
```

## API Endpoints

### POST /api/generate-code
Generates code based on voice input using OpenAI GPT-4.

**Request Body:**
```json
{
  "prompt": "Create a todo app with authentication"
}
```

**Response:**
```json
{
  "type": "fullstack",
  "description": "Todo app with user authentication",
  "files": [
    {
      "name": "app.js",
      "content": "// Generated code here",
      "language": "javascript"
    }
  ]
}
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you have any questions or need help, please open an issue on GitHub.

---

**Built with ❤️ for the future of coding**
