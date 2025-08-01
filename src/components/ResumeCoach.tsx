// src/components/ResumeCoach.tsx
import React, { useState } from 'react';
import { MessageSquareText, XCircle, Send } from 'lucide-react';

const presetQuestions = [
  "What is a good ATS score?",
  "How can I improve my resume format?",
  "What are some in-demand tech keywords?",
  "Should I use a summary or objective?",
];

const staticReplies: Record<string, string> = {
  "What is a good ATS score?": "An ATS score above 80 is generally considered strong for most job applications.",
  "How can I improve my resume format?": "Use consistent fonts, avoid graphics, include clear section headers, and use bullet points.",
  "What are some in-demand tech keywords?": "JavaScript, React, Node.js, REST API, Agile, Git, Docker, SQL, Cloud (AWS, Azure).",
  "Should I use a summary or objective?": "A professional summary is recommended as it highlights your strengths and goals.",
};

export function ResumeCoach() {
  const [open, setOpen] = useState(false);
  const [chat, setChat] = useState<{ q: string; a: string }[]>([]);

  const handleQuestion = (q: string) => {
    const a = staticReplies[q] || "I'll get back to you soon!";
    setChat([...chat, { q, a }]);
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 z-50"
        >
          <MessageSquareText className="w-6 h-6" />
        </button>
      )}

      {/* Chat Panel */}
      {open && (
        <div className="fixed bottom-6 right-6 w-80 bg-white rounded-2xl shadow-xl border border-gray-200 z-50 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-blue-600 text-white">
            <h3 className="text-sm font-semibold">AI Resume Coach</h3>
            <button onClick={() => setOpen(false)}>
              <XCircle className="w-5 h-5" />
            </button>
          </div>

          {/* Chat History */}
          <div className="p-4 space-y-3 text-sm overflow-y-auto max-h-64">
            {chat.map((entry, idx) => (
              <div key={idx}>
                <p className="font-medium text-blue-600 mb-1">You: {entry.q}</p>
                <p className="text-gray-700">AI: {entry.a}</p>
              </div>
            ))}
          </div>

          {/* Quick Questions */}
          <div className="p-3 border-t bg-gray-50">
            <p className="text-xs font-semibold text-gray-600 mb-1">Quick Questions:</p>
            <div className="grid grid-cols-2 gap-2">
              {presetQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => handleQuestion(q)}
                  className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-2 py-1 text-xs rounded"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
