import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, AlertCircle, Star, Download, Eye, Zap, Target, TrendingUp, Award, BarChart3 } from 'lucide-react';

const ResumeReviewer = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setIsAnalyzing(true);
      // Simulate analysis
      setTimeout(() => {
        setIsAnalyzing(false);
        setAnalysisComplete(true);
      }, 3000);
    }
  };

  const analysisResults = {
    overallScore: 78,
    atsScore: 65,
    sections: [
      {
        name: 'Contact Information',
        score: 95,
        status: 'excellent',
        feedback: 'Complete and professional contact details provided.',
        suggestions: [],
        atsImpact: 'High'
      },
      {
        name: 'Professional Summary',
        score: 72,
        status: 'good',
        feedback: 'Good summary but could be more impactful.',
        suggestions: [
          'Add specific achievements with numbers',
          'Include relevant keywords for your target role',
          'Make it more concise and punchy'
        ],
        atsImpact: 'Medium'
      },
      {
        name: 'Work Experience',
        score: 85,
        status: 'excellent',
        feedback: 'Well-structured experience section with good details.',
        suggestions: [
          'Quantify more achievements with metrics',
          'Use stronger action verbs'
        ],
        atsImpact: 'High'
      },
      {
        name: 'Skills',
        score: 68,
        status: 'needs-improvement',
        feedback: 'Skills section needs better organization.',
        suggestions: [
          'Categorize skills (Technical, Soft Skills, etc.)',
          'Add proficiency levels',
          'Include more relevant technical skills'
        ],
        atsImpact: 'High'
      },
      {
        name: 'Education',
        score: 90,
        status: 'excellent',
        feedback: 'Education section is complete and well-formatted.',
        suggestions: [],
        atsImpact: 'Medium'
      },
      {
        name: 'ATS Compatibility',
        score: 65,
        status: 'needs-improvement',
        feedback: 'Resume may face issues with ATS systems.',
        suggestions: [
          'Use standard section headings',
          'Avoid complex formatting',
          'Include more keywords from job descriptions',
          'Use simple fonts and avoid graphics',
          'Save as both PDF and Word formats'
        ],
        atsImpact: 'Critical'
      }
    ],
    keyStrengths: [
      'Clear and professional formatting',
      'Relevant work experience highlighted',
      'Good use of action verbs',
      'Appropriate length (1-2 pages)',
      'Strong educational background',
      'Consistent formatting throughout'
    ],
    criticalIssues: [
      'Missing quantified achievements',
      'Skills section needs better organization',
      'Could improve ATS compatibility',
      'Professional summary needs more impact',
      'Lack of industry-specific keywords',
      'No measurable results in experience section'
    ],
    atsAnalysis: {
      keywordDensity: 45,
      formatCompatibility: 70,
      sectionStructure: 85,
      readability: 90,
      recommendations: [
        'Add more industry-specific keywords',
        'Use standard section headers',
        'Avoid tables and complex formatting',
        'Include skills mentioned in job descriptions',
        'Use bullet points consistently'
      ]
    },
    industryComparison: {
      averageScore: 65,
      topPercentile: 85,
      yourScore: 78,
      ranking: 'Top 25%'
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'excellent':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'good':
        return <CheckCircle className="w-5 h-5 text-yellow-500" />;
      case 'needs-improvement':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getATSImpactColor = (impact) => {
    switch (impact) {
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'High': return 'bg-orange-100 text-orange-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI-Powered Resume 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> ATS Analyzer</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get instant ATS compatibility score and detailed feedback on your resume. 
            Optimize for Applicant Tracking Systems and improve your chances of landing interviews.
          </p>
        </div>

        {!uploadedFile ? (
          /* Upload Section */
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm p-8 text-center hover:shadow-md transition-shadow duration-300">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300 hover:scale-110 hover:rotate-3">
                <Upload className="w-12 h-12 text-blue-600" />
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Upload Your Resume</h2>
              <p className="text-gray-600 mb-8">
                Upload your resume in PDF or Word format to get detailed ATS compatibility analysis and improvement suggestions.
              </p>
              
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 hover:border-blue-400 hover:bg-blue-50 transition-all duration-300">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="resume-upload"
                />
                <label
                  htmlFor="resume-upload"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <FileText className="w-16 h-16 text-gray-400 mb-4 transition-all duration-300 hover:text-blue-500 hover:scale-110" />
                  <span className="text-lg font-medium text-gray-900 mb-2">
                    Click to upload or drag and drop
                  </span>
                  <span className="text-sm text-gray-500">
                    PDF, DOC, or DOCX (max 10MB)
                  </span>
                </label>
              </div>
              
              <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <Zap className="w-6 h-6 text-blue-600" />
                  <div>
                    <div className="font-medium text-gray-900">ATS Analysis</div>
                    <div className="text-sm text-gray-600">Compatibility score</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <Target className="w-6 h-6 text-green-600" />
                  <div>
                    <div className="font-medium text-gray-900">Keyword Optimization</div>
                    <div className="text-sm text-gray-600">Industry keywords</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                  <div>
                    <div className="font-medium text-gray-900">Detailed Scoring</div>
                    <div className="text-sm text-gray-600">Section-wise analysis</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                  <Award className="w-6 h-6 text-orange-600" />
                  <div>
                    <div className="font-medium text-gray-900">Industry Benchmark</div>
                    <div className="text-sm text-gray-600">Compare with peers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : isAnalyzing ? (
          /* Analyzing Section */
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-xl shadow-sm p-8">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                <Zap className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Analyzing Your Resume</h2>
              <p className="text-gray-600 mb-8">
                Our AI is performing comprehensive analysis including ATS compatibility, keyword optimization, formatting, and industry benchmarking...
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span>Parsing content...</span>
                  <span className="text-green-600">✓ Complete</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>ATS compatibility check...</span>
                  <span className="text-blue-600">⟳ Processing</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Keyword analysis...</span>
                  <span className="text-gray-400">⏳ Pending</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Industry benchmarking...</span>
                  <span className="text-gray-400">⏳ Pending</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-6">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
              </div>
              <p className="text-sm text-gray-500 mt-4">This usually takes 30-60 seconds</p>
            </div>
          </div>
        ) : (
          /* Results Section */
          <div className="space-y-8">
            {/* Overall Scores */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-8 text-center hover:shadow-md transition-shadow duration-300">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                    <circle
                      cx="60" cy="60" r="50" stroke="url(#gradient1)" strokeWidth="8" fill="none"
                      strokeLinecap="round" strokeDasharray={`${analysisResults.overallScore * 3.14} 314`}
                      className="transition-all duration-1000 ease-out"
                    />
                    <defs>
                      <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-gray-900">{analysisResults.overallScore}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Overall Score</h3>
                <p className="text-gray-600">Resume quality and completeness</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-8 text-center hover:shadow-md transition-shadow duration-300">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" stroke="#e5e7eb" strokeWidth="8" fill="none" />
                    <circle
                      cx="60" cy="60" r="50" stroke="url(#gradient2)" strokeWidth="8" fill="none"
                      strokeLinecap="round" strokeDasharray={`${analysisResults.atsScore * 3.14} 314`}
                      className="transition-all duration-1000 ease-out"
                    />
                    <defs>
                      <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10B981" />
                        <stop offset="100%" stopColor="#059669" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-gray-900">{analysisResults.atsScore}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">ATS Score</h3>
                <p className="text-gray-600">Applicant Tracking System compatibility</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-8 text-center hover:shadow-md transition-shadow duration-300">
                <div className="mb-4">
                  <TrendingUp className="w-16 h-16 text-orange-500 mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{analysisResults.industryComparison.ranking}</h3>
                <p className="text-gray-600">Industry ranking</p>
                <div className="mt-4 text-sm text-gray-500">
                  Better than {100 - parseInt(analysisResults.industryComparison.ranking.replace(/\D/g, ''))}% of resumes
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex justify-center space-x-4 mb-8">
              <button className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105">
                <Download className="w-5 h-5 mr-2" />
                Download Report
              </button>
              <button className="flex items-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105">
                <Eye className="w-5 h-5 mr-2" />
                View Resume
              </button>
            </div>

            {/* ATS Analysis */}
            <div className="bg-white rounded-xl shadow-sm p-8 hover:shadow-md transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Target className="w-6 h-6 mr-3 text-green-600" />
                ATS Compatibility Analysis
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{analysisResults.atsAnalysis.keywordDensity}%</div>
                  <div className="text-sm text-gray-600">Keyword Density</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">{analysisResults.atsAnalysis.formatCompatibility}%</div>
                  <div className="text-sm text-gray-600">Format Compatibility</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">{analysisResults.atsAnalysis.sectionStructure}%</div>
                  <div className="text-sm text-gray-600">Section Structure</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600 mb-2">{analysisResults.atsAnalysis.readability}%</div>
                  <div className="text-sm text-gray-600">Readability</div>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-3">ATS Optimization Recommendations:</h4>
                <ul className="space-y-2">
                  {analysisResults.atsAnalysis.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Section Analysis */}
            <div className="bg-white rounded-xl shadow-sm p-8 hover:shadow-md transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Section-by-Section Analysis</h3>
              <div className="space-y-6">
                {analysisResults.sections.map((section, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-sm transition-all duration-300 transform hover:scale-[1.01] group">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(section.status)}
                        <h4 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                          {section.name}
                        </h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getATSImpactColor(section.atsImpact)}`}>
                          {section.atsImpact} ATS Impact
                        </span>
                      </div>
                      <span className={`text-2xl font-bold ${getScoreColor(section.score)}`}>
                        {section.score}/100
                      </span>
                    </div>
                    <p className="text-gray-700 mb-4">{section.feedback}</p>
                    {section.suggestions.length > 0 && (
                      <div>
                        <h5 className="font-medium text-gray-900 mb-2">Suggestions for improvement:</h5>
                        <ul className="space-y-1">
                          {section.suggestions.map((suggestion, idx) => (
                            <li key={idx} className="flex items-start">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                              <span className="text-gray-700 text-sm">{suggestion}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Key Insights */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm p-8 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Key Strengths</h3>
                </div>
                <ul className="space-y-3">
                  {analysisResults.keyStrengths.map((strength, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-8 hover:shadow-md transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <AlertCircle className="w-6 h-6 text-red-600 mr-3" />
                  <h3 className="text-xl font-bold text-gray-900">Critical Issues</h3>
                </div>
                <ul className="space-y-3">
                  {analysisResults.criticalIssues.map((issue, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{issue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Industry Comparison */}
            <div className="bg-white rounded-xl shadow-sm p-8 hover:shadow-md transition-shadow duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <BarChart3 className="w-6 h-6 mr-3 text-purple-600" />
                Industry Benchmark Comparison
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <div className="text-3xl font-bold text-gray-600 mb-2">{analysisResults.industryComparison.averageScore}</div>
                  <div className="text-sm text-gray-600">Industry Average</div>
                </div>
                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{analysisResults.industryComparison.yourScore}</div>
                  <div className="text-sm text-gray-600">Your Score</div>
                </div>
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <div className="text-3xl font-bold text-green-600 mb-2">{analysisResults.industryComparison.topPercentile}</div>
                  <div className="text-sm text-gray-600">Top 10% Score</div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <Award className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="font-medium text-blue-900">Performance Insight</span>
                </div>
                <p className="text-sm text-blue-800">
                  Your resume scores {analysisResults.industryComparison.yourScore - analysisResults.industryComparison.averageScore} points above the industry average. 
                  To reach the top 10%, focus on improving your ATS compatibility and adding more quantified achievements.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="text-center space-y-4">
              <button
                onClick={() => {
                  setUploadedFile(null);
                  setAnalysisComplete(false);
                }}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
              >
                Analyze Another Resume
              </button>
              <div className="text-sm text-gray-500">
                Want to improve your score? Use our suggestions and re-upload your optimized resume.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeReviewer;