# AI Resume Analyzer - ATS Score & Feedback Generator

A professional web application that analyzes resumes using OpenAI GPT-3.5 to provide ATS compatibility scores and actionable feedback for job seekers.

## 🚀 Features

- **PDF & Text Upload**: Support for PDF and plain text resume files
- **AI-Powered Analysis**:  Groq AI-Powered Analysis  Leverages LLaMA3 and Mixtral via Groq AP
- **ATS Scoring**: Comprehensive scoring system (0-100) for ATS compatibility
💬 AI Resume Coach Chat – Ask career/resume questions in an interactive chat window
🧰 Resume Rewriter – Instantly rewrite your resume tailored to a specific job description
📈 Score Visualization – Dynamic chart-based view of your resume’s performance
- **Detailed Feedback**: 
  - Strengths and weaknesses identification
  - Missing keywords and skills analysis
  - Format and structure recommendations
  - Actionable improvement suggestions
- **Modern UI**: Beautiful, responsive interface built with React and Tailwind CSS
- **Real-time Processing**: Live file upload with drag-and-drop support

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** for build tooling

### Backend
- **Node.js** with Express.js
- **Groq API** API integration (LLaMA3-70B and Mixtral-8x7B models)
- **pdf-parse** for PDF text extraction
- **Multer** for file upload handling
- **CORS** for cross-origin requests

## 📋 Prerequisites

- Node.js 16+ installed
- OpenAI API key (get one at [OpenAI Platform](https://console.groq.com/home))

## 🚀 Quick Start

### 1. Clone and Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies (if running separately)
cd server && npm install
```

### 2. Environment Setup

Create a `.env` file in the server folder or root directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
NODE_ENV=development
```

### 3. Start Development Servers

```bash
# Start frontend (Vite dev server)
npm run dev

# Start backend (in separate terminal)
cd server && npm run dev:server
```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:3001`.

## 🔧 Configuration

### OpenAI Integration
The application uses the Groq API to run OpenAI models with the following configuration:
- **Model**: `Groq (OpenAI-compatible)`
- **Max Tokens**: 2000
- **Temperature**: 0.3 (for consistent, focused responses)
⚡ Groq provides high-speed inference, enabling lightning-fast resume analysis and AI-powered feedback with minimal latency.

### File Upload Limits

- **Maximum file size**: 10MB
- **Supported formats**: PDF, TXT
- **Upload method**: Drag & drop or click to browse

## 📊 Analysis Features

### ATS Scoring System
- **Overall ATS Score** (0-100)
- **Format Score** - Resume structure and formatting
- **Keyword Score** - Industry-relevant keywords presence
- **Experience Score** - Experience presentation quality

### AI Feedback Categories
1. **Strengths** - What's working well in the resume
2. **Weaknesses** - Areas that need improvement
3. **Suggestions** - Specific, actionable recommendations
4. **Skills Analysis** - Present vs. missing skills
5. **Format Issues** - Structural and formatting problems

## 🚀 Deployment

### Frontend (Vercel)
```bash
npm run build
# Deploy the dist/ folder to Vercel
```

### Backend (Render/Railway)
```bash
# Deploy the server/ folder to your preferred platform
# Make sure to set environment variables
```

## 🔒 Security Features

- File type validation (PDF/TXT only)
- File size limits (10MB max)
- Input sanitization
- Error handling and validation
- CORS configuration

## 🎨 UI/UX Features

- **Responsive Design** - Works on all device sizes
- **Drag & Drop Upload** - Intuitive file upload experience
- **Loading States** - Beautiful loading animations during analysis
- **Color-coded Results** - Visual feedback with green/yellow/red scoring
- **Progress Indicators** - Real-time analysis progress
- **Error Handling** - User-friendly error messages

## 📈 Performance

- **Fast Analysis** - Typically 3-5 seconds per resume
- **Efficient PDF Parsing** - Optimized text extraction
- **Responsive UI** - Smooth interactions and transitions
- **Error Recovery** - Graceful handling of API failures

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for providing the Groq API
- The React and Node.js communities
- Contributors and testers

## 📞 Support

For support, email Saifwork112@gmail.com or create an issue in the GitHub repository.

---

**Built with  Love for job seekers worldwide By saif Akhtar**
