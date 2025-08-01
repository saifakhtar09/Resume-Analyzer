import React from 'react';
import { 
  CheckCircle, 
  AlertCircle, 
  Target,
  Award,
  BookOpen,
  Lightbulb
} from 'lucide-react';
import { AnalysisResult } from '../services/api';

interface AnalysisResultsProps {
  analysis?: AnalysisResult;
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ analysis }) => {
  if (!analysis) {
    return <p className="text-center text-gray-500">No analysis data available.</p>;
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 border-green-200';
    if (score >= 60) return 'bg-yellow-100 border-yellow-200';
    return 'bg-red-100 border-red-200';
  };

  const getProgressBarColor = (score: number) => {
    if (score >= 80) return 'bg-gradient-to-r from-green-500 to-green-600';
    if (score >= 60) return 'bg-gradient-to-r from-yellow-500 to-yellow-600';
    return 'bg-gradient-to-r from-red-500 to-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Score Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <Award className="h-6 w-6 mr-2 text-blue-600" />
            ATS Analysis Results
          </h2>
         <div className={`px-4 py-2 rounded-full text-sm font-medium ${getScoreBgColor(analysis.atsScore * 10)}`}>
  Overall Score: <span className={`font-bold ${getScoreColor(analysis.atsScore * 10)}`}>{analysis.atsScore}/10</span>
</div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'ATS Score', value: analysis.atsScore },
            { label: 'Format', value: analysis.formatScore },
            { label: 'Keywords', value: analysis.keywordScore },
            { label: 'Experience', value: analysis.experienceScore }
          ].map((score, idx) => (
            <div key={idx} className={`p-4 rounded-xl border-2 ${getScoreBgColor(score.value)}`}>
              <div className="text-center">
                <div className={`text-2xl font-bold ${getScoreColor(score.value)}`}>{score.value}</div>
                <div className="text-sm font-medium text-gray-700">{score.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
          <div
  className={`h-4 rounded-full transition-all duration-1000 ${getProgressBarColor(analysis.atsScore * 10)}`}
  style={{ width: `${analysis.atsScore * 10}%` }}
/>

        </div>
        <p className="text-sm text-gray-600 text-center">
          {analysis.atsScore >= 80 ? 'Excellent ATS compatibility!' :
           analysis.atsScore >= 60 ? 'Good, but room for improvement' :
           'Needs significant improvements for ATS systems'}
        </p>
      </div>

      {/* Strengths and Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
            Strengths
          </h3>
          <ul className="space-y-3">
            {analysis.strengths?.length > 0 ? (
              analysis.strengths.map((s, i) => (
                <li key={i} className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3"></div>
                  <span className="text-sm text-gray-700">{s}</span>
                </li>
              ))
            ) : <p className="text-sm text-gray-500">No strengths identified.</p>}
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertCircle className="h-5 w-5 mr-2 text-red-600" />
            Areas for Improvement
          </h3>
          <ul className="space-y-3">
            {analysis.weaknesses?.length > 0 ? (
              analysis.weaknesses.map((w, i) => (
                <li key={i} className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3"></div>
                  <span className="text-sm text-gray-700">{w}</span>
                </li>
              ))
            ) : <p className="text-sm text-gray-500">No weaknesses detected.</p>}
          </ul>
        </div>
      </div>

      {/* Suggestions */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Lightbulb className="h-5 w-5 mr-2 text-blue-600" />
          Improvement Suggestions
        </h3>
        <div className="grid gap-4">
          {analysis.suggestions?.length > 0 ? (
            analysis.suggestions.map((s, i) => (
              <div key={i} className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 mt-0.5">
                    {i + 1}
                  </div>
                  <span className="text-sm text-gray-700">{s}</span>
                </div>
              </div>
            ))
          ) : <p className="text-sm text-gray-500">No suggestions available.</p>}
        </div>
      </div>

      {/* Skills */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
          <BookOpen className="h-5 w-5 mr-2 text-purple-600" />
          Skills Analysis
        </h3>
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <CheckCircle className="h-4 w-4 mr-2 text-green-600" />
              Present Skills ({analysis.presentSkills?.length || 0})
            </h4>
            <div className="flex flex-wrap gap-2">
              {analysis.presentSkills?.map((s, i) => (
                <span key={i} className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full border border-green-200">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-900 mb-3 flex items-center">
              <Target className="h-4 w-4 mr-2 text-orange-600" />
              Recommended Skills ({analysis.missingKeywords?.length || 0})
            </h4>
            <div className="flex flex-wrap gap-2">
              {analysis.missingKeywords?.map((s, i) => (
                <span key={i} className="px-3 py-1 bg-orange-100 text-orange-800 text-xs font-medium rounded-full border border-orange-200">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Format Issues */}
      {analysis.formatIssues?.length > 0 && (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertCircle className="h-5 w-5 mr-2 text-yellow-600" />
            Format Issues
          </h3>
          <ul className="space-y-2">
            {analysis.formatIssues.map((issue, i) => (
              <li key={i} className="flex items-start">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 mr-3"></div>
                <span className="text-sm text-gray-700">{issue}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
