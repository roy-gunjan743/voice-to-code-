import { NextRequest, NextResponse } from 'next/server'

// Dynamic import to handle missing OpenAI key during build
let OpenAI: any = null

try {
  OpenAI = require('openai').default
} catch (error) {
  console.warn('OpenAI module not available')
}

const initializeOpenAI = () => {
  if (!OpenAI) return null
  
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return null
  
  return new OpenAI({ apiKey })
}

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const openai = initializeOpenAI()
    
    if (!openai) {
      // Return a demo response when no API key is configured
      const demoResponse = {
        type: 'frontend' as const,
        description: `Demo Todo App (API key not configured)`,
        files: [
          {
            name: 'todo-app.html',
            content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Todo App</title>
    <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
        .todo-item { display: flex; align-items: center; margin: 10px 0; padding: 10px; border: 1px solid #ddd; border-radius: 5px; }
        .todo-item.completed { text-decoration: line-through; opacity: 0.6; }
        input[type="text"] { flex: 1; padding: 10px; margin-right: 10px; border: 1px solid #ddd; border-radius: 5px; }
        button { padding: 10px 15px; background: #007bff; color: white; border: none; border-radius: 5px; cursor: pointer; }
        button:hover { background: #0056b3; }
        .delete-btn { background: #dc3545; margin-left: 10px; }
        .delete-btn:hover { background: #c82333; }
    </style>
</head>
<body>
    <h1>Todo App</h1>
    <div>
        <input type="text" id="todoInput" placeholder="Add a new todo...">
        <button onclick="addTodo()">Add</button>
    </div>
    <div id="todoList"></div>

    <script>
        let todos = [];
        
        function addTodo() {
            const input = document.getElementById('todoInput');
            const text = input.value.trim();
            if (text) {
                todos.push({ id: Date.now(), text, completed: false });
                input.value = '';
                renderTodos();
            }
        }
        
        function toggleTodo(id) {
            todos = todos.map(todo => 
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            );
            renderTodos();
        }
        
        function deleteTodo(id) {
            todos = todos.filter(todo => todo.id !== id);
            renderTodos();
        }
        
        function renderTodos() {
            const list = document.getElementById('todoList');
            list.innerHTML = todos.map(todo => \`
                <div class="todo-item \${todo.completed ? 'completed' : ''}">
                    <input type="checkbox" \${todo.completed ? 'checked' : ''} 
                           onchange="toggleTodo(\${todo.id})">
                    <span>\${todo.text}</span>
                    <button class="delete-btn" onclick="deleteTodo(\${todo.id})">Delete</button>
                </div>
            \`).join('');
        }
        
        // Add enter key support
        document.getElementById('todoInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') addTodo();
        });
    </script>
</body>
</html>`,
            language: 'html'
          }
        ]
      }
      
      return NextResponse.json(demoResponse)
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: `You are an expert full-stack developer. Given a user's voice description of an app, generate complete, working code files. 

Return a JSON object with this structure:
{
  "type": "frontend" | "backend" | "fullstack",
  "description": "Brief description of what was created",
  "files": [
    {
      "name": "filename.ext",
      "content": "complete file content",
      "language": "javascript|typescript|html|css|python|etc"
    }
  ]
}

Focus on:
- Modern, clean code
- Popular frameworks (React, Next.js, Express, FastAPI, etc.)
- Working examples with sample data
- Responsive design
- Best practices
- Comments explaining key functionality

For simple requests, create a single-page app. For complex requests, create multiple files with proper structure.`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 4000,
    })

    const responseContent = completion.choices[0]?.message?.content

    if (!responseContent) {
      throw new Error('No response from OpenAI')
    }

    // Try to parse JSON response
    let generatedCode
    try {
      generatedCode = JSON.parse(responseContent)
    } catch (parseError) {
      // If parsing fails, create a simple structure
      generatedCode = {
        type: 'frontend',
        description: 'Generated code based on your request',
        files: [
          {
            name: 'app.js',
            content: responseContent,
            language: 'javascript'
          }
        ]
      }
    }

    return NextResponse.json(generatedCode)

  } catch (error) {
    console.error('Error generating code:', error)
    return NextResponse.json(
      { error: 'Failed to generate code' },
      { status: 500 }
    )
  }
}
