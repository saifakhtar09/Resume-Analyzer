const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
console.log("🧪 Using API Base URL:", API_BASE_URL);

// -------- Types --------
export interface AnalysisResult {
  atsScore: number;
  formatScore: number;
  keywordScore: number;
  experienceScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  missingKeywords: string[];
  presentSkills: string[];
  formatIssues: string[];
}

export interface ApiResponse {
  success: boolean;
  analysis: AnalysisResult;
  extractedText: string;
}

// -------- Resume Analysis --------
export const analyzeResume = async (file: File): Promise<ApiResponse> => {
  const formData = new FormData();
  formData.append('resume', file);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000); // 15s timeout

  try {
    const response = await fetch(`${API_BASE_URL}/analyze-resume`, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Resume analysis failed (raw response):", errorText);

      try {
        const errorData = JSON.parse(errorText);
        throw new Error(errorData.error || 'Failed to analyze resume');
      } catch {
        throw new Error('Server returned malformed error response');
      }
    }

    try {
      const result: ApiResponse = await response.json();
      console.log("✅ Resume analysis result:", result);
      return result;
    } catch (jsonErr) {
      const raw = await response.text();
      console.error("❌ Could not parse JSON. Raw response:", raw);
      throw new Error("Invalid JSON returned by resume analysis endpoint");
    }

  } catch (error) {
    console.error("🔥 Resume analysis error:", error);
    throw error;
  }
};

// -------- Resume vs Job Comparison --------
export const compareResumeToJob = async (
  resumeText: string,
  jobText: string
): Promise<{ comparison: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/compare-resume`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ resumeText, jobDescription: jobText }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Comparison failed (raw):", errorText);
      throw new Error('Failed to compare resume with job description');
    }

    try {
      const result = await response.json();
      console.log("📋 Resume vs Job Comparison Result:", result);
      return result;
    } catch (jsonErr) {
      const raw = await response.text();
      console.error("❌ Could not parse JSON from comparison. Raw response:", raw);
      throw new Error("Invalid JSON returned by comparison endpoint");
    }

  } catch (err) {
    console.error("❌ Job comparison error:", err);
    throw err;
  }
};

// -------- Server Health --------
export const checkServerHealth = async (): Promise<{ status: string; timestamp: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);

    if (!response.ok) {
      throw new Error('Server health check failed');
    }

    try {
      const result = await response.json();
      console.log("💓 Server health check:", result);
      return result;
    } catch (jsonErr) {
      const raw = await response.text();
      console.error("❌ Could not parse JSON from health check. Raw response:", raw);
      throw new Error("Invalid JSON from server health endpoint");
    }

  } catch (error) {
    console.error("🚑 Health check error:", error);
    throw error;
  }
};
