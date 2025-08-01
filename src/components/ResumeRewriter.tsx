import React, { useState } from 'react';
import { AlertCircle, Sparkles, Loader2 } from 'lucide-react';

export const ResumeRewriter = () => {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [rewrittenResume, setRewrittenResume] = useState('');
  const [chat, setChat] = useState<{ q: string; a: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 🧠 Ask the AI Coach
  const handleQuestion = async (q: string) => {
    setLoading(true);
    setChat([...chat, { q, a: 'Thinking...' }]);

    try {
      const res = await fetch('http://localhost:3001/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q }),
      });

      const data = await res.json();
      const newAnswer = data.answer || 'No reply.';


      setChat((prev) => [...prev.slice(0, -1), { q, a: newAnswer }]);
    } catch (err) {
      setChat((prev) => [...prev.slice(0, -1), { q, a: 'Server error. Try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleRewrite = async () => {
    if (!resumeText || !jobDescription) {
      setError('Both resume and job description are required.');
      return;
    }

    setLoading(true);
    setError('');
    setRewrittenResume('');

    try {
      const response = await fetch('http://localhost:3001/api/rewrite-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeText, jobDescription }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Failed to rewrite resume');

      setRewrittenResume(data.rewrittenResume);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 mt-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <Sparkles className="h-5 w-5 mr-2 text-indigo-600" />
        AI Resume Rewriter
      </h2>

      <textarea
        placeholder="Paste your resume here..."
        value={resumeText}
        onChange={(e) => setResumeText(e.target.value)}
        rows={8}
        className="w-full p-3 border border-gray-300 rounded-lg text-sm resize-none"
      />

      <textarea
        placeholder="Paste the job description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        rows={6}
        className="w-full p-3 border border-gray-300 rounded-lg text-sm resize-none mt-4"
      />

      {error && (
        <div className="p-3 bg-red-50 border border-red-300 rounded-md text-sm text-red-700 flex items-center mb-4">
          <AlertCircle className="w-4 h-4 mr-2" />
          {error}
        </div>
      )}

      <button
        onClick={handleRewrite}
        disabled={loading}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all mt-2"
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
            Rewriting...
          </div>
        ) : (
          <>✨ Rewrite My Resume</>
        )}
      </button>

      {rewrittenResume && (
        <div className="mt-6 p-4 border border-gray-200 bg-gray-50 rounded-lg text-sm whitespace-pre-wrap">
          {rewrittenResume}
        </div>
      )}

      {/* Optional: Ask AI Coach */}
      <div className="mt-8">
        <h3 className="text-md font-semibold mb-2">💬 Ask the AI Coach</h3>
        <input
          type="text"
          placeholder="Ask a question like 'How can I improve my resume?'"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.currentTarget.value.trim()) {
              handleQuestion(e.currentTarget.value.trim());
              e.currentTarget.value = '';
            }
          }}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
        />

        <div className="mt-4 space-y-2 text-sm">
          {chat.map((c, i) => (
            <div key={i} className="p-3 border border-gray-100 rounded-md bg-gray-50">
              <strong className="block text-gray-800">Q:</strong> {c.q}
              <br />
              <strong className="block text-gray-800 mt-2">A:</strong> {c.a}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
