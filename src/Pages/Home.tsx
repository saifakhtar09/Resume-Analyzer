// src/pages/Home.tsx
import React, { useState } from 'react';
import {
    FileSearch,
    Zap,
    AlertCircle,
    CheckCircle,
    FileText,
    Target
} from 'lucide-react';

import { FileUpload } from '../components/FileUpload';
import { AnalysisResults } from '../components/AnalysisResults';
import { ComparisonResults } from '../components/ComparisonResults';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { analyzeResume, compareResumeToJob, AnalysisResult } from '../services/api';
import { downloadPDFReport } from '../components/PDFReport';
import { ScoreCharts } from '../components/ScoreCharts';
import { ResumeRewriter } from '../components/ResumeRewriter';
import { ResumeCoach } from '../components/ResumeCoach';

function Home() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
    const [comparisonResult, setComparisonResult] = useState<any>(null);
    const [jobDescription, setJobDescription] = useState('');
    const [error, setError] = useState<string | null>(null);

    const handleFileSelect = (file: File) => {
        setSelectedFile(file);
        setAnalysis(null);
        setComparisonResult(null);
        setError(null);
    };

    const handleAnalyze = async () => {
        if (!selectedFile) return;

        setIsAnalyzing(true);
        setError(null);
        setComparisonResult(null);

        try {
            const response = await analyzeResume(selectedFile);
            setAnalysis(response.analysis);

            if (jobDescription.trim()) {
                const comparison = await compareResumeToJob(response.extractedText, jobDescription);
                setComparisonResult(comparison.comparison);
            }
        } catch (err) {
            console.error('❌ Resume analysis error:', err);
            setError(err instanceof Error ? err.message : 'An error occurred during analysis');
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-3">
                            <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                                <FileSearch className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">AI Resume Analyzer</h1>
                                <p className="text-sm text-gray-600">ATS Score + Groq AI Feedback</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <Zap className="h-4 w-4 text-yellow-500" />
                            <span>Powered by Groq AI</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Upload Panel */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 sticky top-24">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                                <FileText className="h-5 w-5 mr-2 text-blue-600" />
                                Upload Resume
                            </h2>

                            <FileUpload
                                onFileSelect={handleFileSelect}
                                selectedFile={selectedFile}
                                isAnalyzing={isAnalyzing}
                            />

                            <textarea
                                className="mt-4 w-full p-3 border border-gray-300 rounded-lg resize-none text-sm"
                                placeholder="Paste the job description here..."
                                rows={6}
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                            ></textarea>

                            {error && (
                                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                                    <div className="flex items-center">
                                        <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                                        <span className="text-sm text-red-700">{error}</span>
                                    </div>
                                </div>
                            )}

                            <button
                                onClick={handleAnalyze}
                                disabled={!selectedFile || isAnalyzing}
                                className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
                            >
                                {isAnalyzing ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                                        Analyzing with AI...
                                    </>
                                ) : (
                                    <>
                                        <FileSearch className="h-4 w-4 mr-2" />
                                        Analyze with AI
                                    </>
                                )}
                            </button>

                            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                                <h3 className="font-medium text-gray-900 mb-2">What you'll get:</h3>
                                <ul className="text-sm text-gray-600 space-y-1">
                                    <li className="flex items-center">
                                        <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                                        ATS compatibility score
                                    </li>
                                    <li className="flex items-center">
                                        <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                                        Detailed AI feedback
                                    </li>
                                    <li className="flex items-center">
                                        <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                                        Improvement suggestions
                                    </li>
                                    <li className="flex items-center">
                                        <CheckCircle className="h-3 w-3 text-green-500 mr-2" />
                                        Skills gap analysis
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Result Panel */}
                    <div className="lg:col-span-2">
                        {isAnalyzing ? (
                            <LoadingSpinner />
                        ) : analysis ? (
                            <>
                                <div id="report-content">
                                    <AnalysisResults analysis={analysis} />
                                    <ScoreCharts
                                        atsScore={analysis.atsScore}
                                        formatScore={analysis.formatScore}
                                        keywordScore={analysis.keywordScore}
                                        experienceScore={analysis.experienceScore}
                                    />
                                    {comparisonResult && <ComparisonResults result={comparisonResult} />}
                                </div>

                                <button
                                    onClick={() => downloadPDFReport('report-content')}
                                    className="mt-6 bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 transition"
                                >
                                    📄 Download PDF Report
                                </button>

                                <div className="mt-8">
                                    <ResumeRewriter />
                                </div>
                            </>
                        ) : (
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-12 text-center">
                                <FileSearch className="h-16 w-16 text-gray-400 mx-auto mb-6" />
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    Ready to Optimize Your Resume?
                                </h3>
                                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                                    Upload your resume to get instant AI-powered feedback, ATS scoring, and actionable suggestions to improve your job application success rate.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                                        <Target className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                                        <h4 className="font-medium text-gray-900 mb-1">ATS Score</h4>
                                        <p className="text-xs text-gray-600">Scored out of 100 for ATS compatibility</p>
                                    </div>
                                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                                        <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                                        <h4 className="font-medium text-gray-900 mb-1">AI Analysis</h4>
                                        <p className="text-xs text-gray-600">Groq-powered review of skills & format</p>
                                    </div>
                                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                                        <Zap className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                                        <h4 className="font-medium text-gray-900 mb-1">Smart Suggestions</h4>
                                        <p className="text-xs text-gray-600">Get AI-backed insights to boost your resume</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <ResumeCoach />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
