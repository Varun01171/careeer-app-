import React from 'react';
import { Link } from 'react-router-dom';
import { Code, Map, Calculator, FileText, ArrowRight, BookOpen, Target, TrendingUp, Brain } from 'lucide-react';

const Learning = () => {
  const resources = [
    {
      icon: Code,
      title: 'DSA Corner',
      description: 'Daily programming challenges and curated problem sets for interview preparation',
      link: '/learning/dsa',
      color: 'from-blue-500 to-blue-600',
      features: ['500+ Problems', 'Daily Challenges', 'Difficulty Levels', 'Solutions & Explanations']
    },
    {
      icon: Map,
      title: 'Career Roadmaps',
      description: 'Step-by-step guides for different tech career paths and skill development',
      link: '/learning/roadmaps',
      color: 'from-purple-500 to-purple-600',
      features: ['Interactive Roadmaps', 'Skill Assessments', 'Resource Links', 'Progress Tracking']
    },
    {
      icon: Brain,
      title: 'Interview Prep',
      description: 'Comprehensive interview preparation with questions, mock interviews, and tips',
      link: '/learning/interview-prep',
      color: 'from-green-500 to-green-600',
      features: ['500+ Questions', 'Mock Interviews', 'Company Experiences', 'Expert Tips']
    },
    {
      icon: Calculator,
      title: 'Tax Calculator',
      description: 'Calculate your take-home salary and understand tax implications for freshers',
      link: '/learning/tax-calculator',
      color: 'from-orange-500 to-orange-600',
      features: ['Salary Calculator', 'Tax Breakdown', 'Investment Planning', 'Savings Tips']
    },
    {
      icon: FileText,
      title: 'Resume Review',
      description: 'Get your resume reviewed by industry experts and AI-powered feedback',
      link: '/tools/resume-reviewer',
      color: 'from-pink-500 to-pink-600',
      features: ['Expert Reviews', 'AI Feedback', 'ATS Optimization', 'Templates']
    }
  ];

  const stats = [
    { label: 'Problems Solved', value: '25,000+', icon: Code },
    { label: 'Learning Paths', value: '12', icon: Map },
    { label: 'Success Rate', value: '87%', icon: Target },
    { label: 'Weekly Active Users', value: '5,000+', icon: TrendingUp }
  ];

  const recentProblems = [
    { title: 'Two Sum', difficulty: 'Easy', solved: 1234 },
    { title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', solved: 892 },
    { title: 'Merge Two Sorted Lists', difficulty: 'Easy', solved: 1456 },
    { title: 'Valid Parentheses', difficulty: 'Easy', solved: 1678 }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Hard': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Accelerate Your 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Learning Journey</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Master the skills you need to succeed in tech with our comprehensive learning resources, 
            practice problems, and career guidance tools.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group cursor-pointer">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg mb-4 transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3">
                  <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400 transition-colors duration-300 group-hover:text-purple-600 dark:group-hover:text-purple-400" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{stat.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Learning Resources */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {resources.map((resource, index) => {
            const Icon = resource.icon;
            return (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden transform hover:scale-105 hover:-translate-y-2 group">
                <div className="p-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${resource.color} rounded-xl mb-6 transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{resource.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">{resource.description}</p>
                  
                  <ul className="space-y-2 mb-8">
                    {resource.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 transition-all duration-300 group-hover:scale-125"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to={resource.link}
                    className={`group/btn inline-flex items-center px-6 py-3 bg-gradient-to-r ${resource.color} text-white font-medium rounded-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95`}
                  >
                    Get Started
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Problems Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 mb-16 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Trending Problems</h2>
            <Link
              to="/learning/dsa"
              className="group text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium flex items-center transition-colors duration-300"
            >
              View All Problems
              <ArrowRight className="ml-1 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recentProblems.map((problem, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-300 dark:hover:border-gray-600 transition-all duration-300 transform hover:scale-105 hover:shadow-sm group cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full transition-all duration-300 group-hover:scale-125"></div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{problem.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">{problem.solved} solved</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)} transition-all duration-300 hover:scale-105`}>
                  {problem.difficulty}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-center text-white hover:shadow-xl transition-shadow duration-300">
          <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-80 transition-all duration-300 hover:scale-110 hover:rotate-3" />
          <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of learners who are already advancing their careers with our comprehensive resources.
          </p>
          <Link
            to="/learning/dsa"
            className="group inline-flex items-center px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
          >
            Start with DSA Problems
            <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Learning;