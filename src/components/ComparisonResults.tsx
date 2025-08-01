import React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

interface ComparisonResult {
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  summary: string;
}

interface Props {
  result: ComparisonResult;
}

export const ComparisonResults: React.FC<Props> = ({ result }) => {
  const getColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getBarColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 mt-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <CheckCircle className="h-5 w-5 text-blue-600 mr-2" />
        Resume vs Job Match Result
      </h3>

      {/* Match Percentage */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-1 text-sm">
          <span className="font-medium text-gray-700">Match Percentage</span>
          <span className={`font-bold ${getColor(result.matchPercentage)}`}>
            {result.matchPercentage}%
          </span>
        </div>
        <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-3 ${getBarColor(result.matchPercentage)} transition-all duration-700`}
            style={{ width: `${result.matchPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Matched Skills */}
      <div className="mb-4">
        <h4 className="font-medium text-gray-800 mb-2">Matched Skills</h4>
        {result.matchedSkills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {result.matchedSkills.map((skill, index) => (
              <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full border border-green-200">
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 italic">No matching skills found.</p>
        )}
      </div>

      {/* Missing Skills */}
      <div className="mb-4">
        <h4 className="font-medium text-gray-800 mb-2">Missing Skills</h4>
        {result.missingSkills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {result.missingSkills.map((skill, index) => (
              <span key={index} className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full border border-red-200">
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 italic">No missing skills detected.</p>
        )}
      </div>

      {/* Summary Box */}
      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-gray-700">
        <AlertCircle className="h-4 w-4 inline-block text-blue-500 mr-2 -mt-1" />
        {result.summary}
      </div>
    </div>
  );
};
