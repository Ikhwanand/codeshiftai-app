# 🔄 CodeShift AI

> AI-powered code converter that translates code between programming languages instantly.

![CodeShift AI](https://img.shields.io/badge/Powered%20by-Agno%20AI-blue?style=for-the-badge)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/Frontend-React%2019-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)

## ✨ Features

- 🚀 **Real-time Code Conversion** - Convert code between 12+ programming languages
- ⚡ **Streaming Response** - See converted code appear in real-time as AI generates it
- 🎨 **Modern UI** - Beautiful dark-mode interface with smooth animations
- 🔧 **Preserves Logic** - Maintains original functionality and comments
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile

## 🌐 Supported Languages

| Language   | Convert From | Convert To |
| ---------- | :----------: | :--------: |
| Python     |      ✅      |     ✅     |
| JavaScript |      ✅      |     ✅     |
| TypeScript |      ✅      |     ✅     |
| Java       |      ✅      |     ✅     |
| C#         |      ✅      |     ✅     |
| C++        |      ✅      |     ✅     |
| Go         |      ✅      |     ✅     |
| Rust       |      ✅      |     ✅     |
| Ruby       |      ✅      |     ✅     |
| PHP        |      ✅      |     ✅     |
| Swift      |      ✅      |     ✅     |
| Kotlin     |      ✅      |     ✅     |

## 📁 Project Structure

```
codeshift-app/
├── backend/                 # FastAPI + Agno Backend
│   ├── app/
│   │   ├── __init__.py
│   │   ├── config.py        # Configuration & environment
│   │   ├── agent.py         # Agno AI agent for code conversion
│   │   ├── schemas.py       # Pydantic models
│   │   └── routers/
│   │       ├── __init__.py
│   │       └── convert.py   # API endpoints
│   ├── main.py              # FastAPI application
│   ├── .env                 # Environment variables
│   └── venv/                # Python virtual environment
│
├── frontend/                # React + Vite Frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Header.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── CodeConverter.tsx
│   │   │   ├── CodeEditor.tsx
│   │   │   ├── LanguageSelector.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── LanguageShowcase.tsx
│   │   │   └── Footer.tsx
│   │   ├── services/
│   │   │   └── api.ts       # API service
│   │   ├── types/
│   │   │   └── index.ts     # TypeScript types
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css        # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+
- **Python** 3.10+
- **NVIDIA API Key** (or OpenAI API Key)

### 1. Clone the Repository

```bash
git clone https://github.com/ikhwanand/codeshift-app.git
cd codeshift-app
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install fastapi uvicorn python-dotenv pydantic-settings agno openai

# Create .env file
echo "NVIDIA_API_KEY=your_nvidia_api_key_here" > .env
echo "MODEL_ID=nvidia/llama-3.1-nemotron-70b-instruct" >> .env

# Run the server
uvicorn main:app --reload --port 8000
```

### 3. Frontend Setup

```bash
# Open new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## 🔌 API Endpoints

| Method | Endpoint              | Description                  |
| ------ | --------------------- | ---------------------------- |
| `GET`  | `/`                   | Welcome message              |
| `GET`  | `/health`             | Health check with model info |
| `POST` | `/api/convert`        | Convert code (sync)          |
| `POST` | `/api/convert/stream` | Convert code (SSE streaming) |

### Example Request

```bash
curl -X POST http://localhost:8000/api/convert \
  -H "Content-Type: application/json" \
  -d '{
    "source_code": "def hello():\n    print(\"Hello, World!\")",
    "source_language": "python",
    "target_language": "javascript",
    "preserve_comments": true
  }'
```

### Example Response

```json
{
  "converted_code": "function hello() {\n    console.log(\"Hello, World!\");\n}",
  "source_language": "python",
  "target_language": "javascript",
  "success": true,
  "error": null
}
```

## ⚙️ Environment Variables

### Backend (`.env`)

| Variable         | Description               | Required |
| ---------------- | ------------------------- | -------- |
| `NVIDIA_API_KEY` | NVIDIA NIM API key        | Yes\*    |
| `OPENAI_API_KEY` | OpenAI API key (fallback) | No       |
| `MODEL_ID`       | Model identifier          | No       |
| `DEBUG`          | Enable debug mode         | No       |

\*Either NVIDIA or OpenAI API key is required.

## 🛠️ Tech Stack

### Backend

- **FastAPI** - High-performance Python web framework
- **Agno** - AI agent framework
- **Pydantic** - Data validation
- **Uvicorn** - ASGI server

### Frontend

- **React 19** - UI library
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Framer Motion** - Animations
- **Axios** - HTTP client
- **React Icons** - Icon library

## 🎨 UI Features

- **Dark Mode** - Easy on the eyes with a tech-focused aesthetic
- **Glassmorphism** - Modern frosted glass effects
- **Smooth Animations** - Powered by Framer Motion
- **Real-time Streaming** - Watch code convert character by character
- **Responsive Layout** - Works on all screen sizes

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- [Agno](https://agno.com) - AI agent framework
- [NVIDIA NIM](https://developer.nvidia.com/nim) - AI inference platform
- [Tailwind CSS](https://tailwindcss.com) - CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library

---

<p align="center">
  Made with ❤️ by CodeShift Team
</p>
