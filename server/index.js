import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import pdfjs from 'pdfjs-dist/legacy/build/pdf.js';
import fetch from 'node-fetch';

dotenv.config();
const { getDocument } = pdfjs;
const app = express();
const PORT = process.env.PORT || 3001;

// -------- GROQ API Key Check --------
if (!process.env.GROQ_API_KEY) {
  console.error("❌ GROQ_API_KEY not set in environment.");
  process.exit(1);
}

// -------- Middlewares --------
app.use(cors());
app.use(express.json());

// -------- Multer setup --------
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const validTypes = ['application/pdf', 'text/plain'];
    cb(null, validTypes.includes(file.mimetype));
  },
});

// -------- Helpers --------
const sanitize = (text = '') => text.trim().slice(0, 3000);

async function extractTextFromPDF(buffer) {
  const pdf = await getDocument({ data: buffer }).promise;
  let text = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map((item) => item.str).join(' ') + '\n';
  }
  return text;
}

// -------- Resume Analysis --------
async function analyzeResumeWithGroq(resumeText) {
  const prompt = `You're an expert ATS and resume reviewer.

Resume:
--------------------
${resumeText}
--------------------

Return output as valid JSON in this format:
{
  "atsScore": number,
  "formatScore": number,
  "keywordScore": number,
  "experienceScore": number,
  "strengths": [string],
  "weaknesses": [string],
  "suggestions": [string],
  "missingKeywords": [string],
  "presentSkills": [string],
  "formatIssues": [string]
}`;

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: 'llama3-70b-8192',
      messages: [
        { role: 'system', content: 'Return only valid JSON. No markdown.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.3,
      max_tokens: 2000,
    }),
  });

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || '{}';

  try {
    const jsonStart = content.indexOf('{');
    const jsonEnd = content.lastIndexOf('}');
    const jsonString = content.slice(jsonStart, jsonEnd + 1);
    const parsed = JSON.parse(jsonString);

    return {
      atsScore: parsed.atsScore || 0,
      formatScore: parsed.formatScore || 0,
      keywordScore: parsed.keywordScore || 0,
      experienceScore: parsed.experienceScore || 0,
      strengths: parsed.strengths || [],
      weaknesses: parsed.weaknesses || [],
      suggestions: parsed.suggestions || [],
      missingKeywords: parsed.missingKeywords || [],
      presentSkills: parsed.presentSkills || [],
      formatIssues: parsed.formatIssues || [],
    };
  } catch (err) {
    console.error('❌ JSON parsing error from Groq:', content);
    throw new Error('Groq returned invalid JSON format');
  }
}

// -------- /api/analyze-resume --------
app.post('/api/analyze-resume', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const buffer = req.file.buffer;
    const resumeText = req.file.mimetype === 'application/pdf'
      ? await extractTextFromPDF(buffer)
      : buffer.toString('utf-8');

    if (!resumeText.trim()) {
      return res.status(400).json({ error: 'Could not extract text from file' });
    }

    const analysis = await analyzeResumeWithGroq(resumeText);
    res.json({
      success: true,
      analysis,
      extractedText: resumeText.slice(0, 500) + '...',
    });
  } catch (err) {
    console.error('❌ Analysis error:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to analyze resume',
      details: err.message,
      analysis: {
        atsScore: 0,
        formatScore: 0,
        keywordScore: 0,
        experienceScore: 0,
        strengths: [], weaknesses: [], suggestions: [],
        missingKeywords: [], presentSkills: [], formatIssues: []
      },
      extractedText: '',
    });
  }
});

// -------- /api/rewrite-resume --------
app.post('/api/rewrite-resume', async (req, res) => {
  const resumeText = sanitize(req.body.resumeText);
  const jobDescription = sanitize(req.body.jobDescription);

  if (!resumeText || !jobDescription) {
    return res.status(400).json({ error: 'Both resume and job description are required.' });
  }

  const prompt = `You're an expert career coach. Rewrite the resume below to perfectly match the job description. Make it more impactful, aligned to keywords, and ATS-friendly while keeping it professional.

Resume:
--------------------
${resumeText}

Job Description:
--------------------
${jobDescription}

Return only the rewritten resume text.`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'mixtral-8x7b-32768-v0.1',
        messages: [
          { role: 'system', content: 'Return only the rewritten resume text.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.5,
        max_tokens: 3000
      })
    });

    const result = await response.json();
    const rewritten = result.choices?.[0]?.message?.content || '';
    res.json({ success: true, rewrittenResume: rewritten });
  } catch (err) {
    console.error('❌ Resume Rewrite Error:', err.message);
    res.status(500).json({ error: 'Failed to rewrite resume', details: err.message });
  }
});

// -------- /api/compare-resume --------
app.post('/api/compare-resume', async (req, res) => {
  const resumeText = sanitize(req.body.resumeText);
  const jobDescription = sanitize(req.body.jobDescription);

  if (!resumeText || !jobDescription) {
    return res.status(400).json({ error: 'Missing resumeText or jobDescription' });
  }

  const prompt = `Compare the resume to the job description and return JSON:
{
  "matchPercentage": number,
  "matchedSkills": [string],
  "missingSkills": [string],
  "summary": string
}

Resume:
${resumeText}

Job Description:
${jobDescription}`;

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'mixtral-8x7b-32768-v0.1',
        messages: [
          { role: 'system', content: 'Return only valid JSON. No markdown.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.3,
        max_tokens: 2000,
      }),
    });

    const result = await groqRes.json();
    const content = result.choices?.[0]?.message?.content || '{}';

    const jsonStart = content.indexOf('{');
    const jsonEnd = content.lastIndexOf('}');
    const jsonString = content.slice(jsonStart, jsonEnd + 1);
    const parsed = JSON.parse(jsonString);

    res.json({ success: true, comparison: parsed });
  } catch (err) {
    console.error('❌ Compare Error:', err.message);
    res.status(500).json({ error: 'Comparison failed', details: err.message });
  }
});

// -------- /api/coach -------- ✅ FINAL VERSION
app.post('/api/coach', async (req, res) => {
  const { question } = req.body;

  console.log('🤖 Received question:', question);

  if (!question) {
    return res.status(400).json({ error: 'Missing question' });
  }

  const prompt = `You're a professional resume coach. Answer the following question in a helpful and concise way:\n\n"${question}"`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'mixtral-8x7b-32768-v0.1',
        messages: [
          { role: 'system', content: 'You are a resume and job application expert.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.5,
        max_tokens: 1000,
      }),
    });

    const result = await response.json();
    console.log('✅ GROQ raw result:', result);

    const answer = result.choices?.[0]?.message?.content || 'No reply generated.';
    res.json({ success: true, answer });

  } catch (err) {
    console.error('❌ AI Coach Error:', err.message);
    res.status(500).json({ error: 'Failed to get AI response', details: err.message });
  }
});
// -------- Health Check --------
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// -------- Error Handler --------
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({ error: 'File too large. Max 10MB.' });
  }
  res.status(500).json({ error: err.message });
});

// -------- Start Server --------
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});
