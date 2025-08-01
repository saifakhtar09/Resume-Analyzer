import React from 'react';
import { ScanSearch, Zap } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  message = "Analyzing your resume with AI..." 
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-12 text-center">
      <div className="relative">
        {/* Animated Icon */}
        <div className="relative mx-auto mb-6">
          <div className="absolute inset-0 animate-ping">
            <ScanSearch className="h-16 w-16 text-blue-400 mx-auto opacity-75" />
          </div>
          <ScanSearch className="h-16 w-16 text-blue-600 mx-auto relative z-10" />
          <Zap className="h-6 w-6 text-yellow-500 absolute -top-1 -right-1 animate-bounce" />
        </div>

        {/* Loading Text */}
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          AI Analysis in Progress
        </h3>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          {message}
        </p>

        {/* Progress Steps */}
        <div className="space-y-3 max-w-sm mx-auto">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Extracting content</span>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Analyzing with Groq AI</span>
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse delay-300"></div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Generating feedback</span>
            <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse delay-700"></div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mt-8">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};
