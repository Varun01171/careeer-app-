import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Code, Filter, Search, Star, CheckCircle, Clock, TrendingUp, Target, Award, BarChart3, Users, Calendar, Zap } from 'lucide-react';

const DSAProblems = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('all');

  const stats = [
    { label: 'Coding Problems', value: '3,700+', icon: Code, color: 'from-blue-500 to-blue-600' },
    { label: 'Companies', value: '750+', icon: Users, color: 'from-green-500 to-green-600' },
    { label: 'Study Plans', value: '12', icon: Target, color: 'from-purple-500 to-purple-600' },
    { label: 'Success Rate', value: '87%', icon: TrendingUp, color: 'from-orange-500 to-orange-600' }
  ];

  const topicCategories = [
    { name: 'Arrays', problems: 580, icon: '📊', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
    { name: 'Strings', problems: 420, icon: '🔤', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
    { name: 'Linked Lists', problems: 62, icon: '🔗', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' },
    { name: 'Trees', problems: 185, icon: '🌳', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' },
    { name: 'Dynamic Programming', problems: 247, icon: '⚡', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200' },
    { name: 'Graphs', problems: 168, icon: '🕸️', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200' },
    { name: 'Sorting', problems: 47, icon: '📈', color: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200' },
    { name: 'Greedy', problems: 103, icon: '🎯', color: 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200' }
  ];

  const topCompanies = [
    { name: 'Google', problems: 245, logo: 'G', color: 'bg-blue-500', textColor: 'text-white' },
    { name: 'Amazon', problems: 189, logo: 'A', color: 'bg-orange-500', textColor: 'text-white' },
    { name: 'Meta', problems: 173, logo: 'M', color: 'bg-blue-600', textColor: 'text-white' },
    { name: 'Apple', problems: 128, logo: 'A', color: 'bg-gray-800', textColor: 'text-white' },
    { name: 'Microsoft', problems: 156, logo: 'M', color: 'bg-green-500', textColor: 'text-white' }
  ];

  const problems = [
    {
      id: 1,
      title: 'Two Sum',
      difficulty: 'Easy',
      category: 'Array',
      solved: 1234,
      acceptance: '47.8%',
      premium: false,
      tags: ['Array', 'Hash Table'],
      description: 'Given an array of integers, return indices of the two numbers such that they add up to a specific target.',
      companies: ['Google', 'Amazon', 'Microsoft']
    },
    {
      id: 2,
      title: 'Add Two Numbers',
      difficulty: 'Medium',
      category: 'Linked List',
      solved: 892,
      acceptance: '32.4%',
      premium: false,
      tags: ['Linked List', 'Math'],
      description: 'You are given two non-empty linked lists representing two non-negative integers.',
      companies: ['Meta', 'Apple']
    },
    {
      id: 3,
      title: 'Longest Substring Without Repeating Characters',
      difficulty: 'Medium',
      category: 'String',
      solved: 678,
      acceptance: '31.2%',
      premium: false,
      tags: ['Hash Table', 'String', 'Sliding Window'],
      description: 'Find the length of the longest substring without repeating characters.',
      companies: ['Amazon', 'Google']
    },
    {
      id: 4,
      title: 'Median of Two Sorted Arrays',
      difficulty: 'Hard',
      category: 'Array',
      solved: 234,
      acceptance: '28.7%',
      premium: false,
      tags: ['Array', 'Binary Search', 'Divide and Conquer'],
      description: 'Find the median of the two sorted arrays.',
      companies: ['Google', 'Meta', 'Apple']
    },
    {
      id: 5,
      title: 'Longest Palindromic Substring',
      difficulty: 'Medium',
      category: 'String',
      solved: 567,
      acceptance: '29.8%',
      premium: false,
      tags: ['String', 'Dynamic Programming'],
      description: 'Find the longest palindromic substring in a given string.',
      companies: ['Microsoft', 'Amazon']
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Hard': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const filteredProblems = problems.filter(problem => {
    const matchesDifficulty = selectedDifficulty === 'all' || problem.difficulty.toLowerCase() === selectedDifficulty;
    const matchesCategory = selectedCategory === 'all' || problem.category.toLowerCase() === selectedCategory;
    const matchesCompany = selectedCompany === 'all' || problem.companies.some(company => company.toLowerCase() === selectedCompany);
    const matchesSearch = problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         problem.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesDifficulty && matchesCategory && matchesCompany && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/learning"
          className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-6 transition-colors duration-300"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Learning
        </Link>

        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Master Data Structures & Algorithms
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-6">
              Build the skills you need to ace technical interviews with our comprehensive learning platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                Start Practicing
              </button>
              <button className="px-8 py-3 border border-white text-white font-medium rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105">
                View Study Plans
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group cursor-pointer">
                <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg mb-4 transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{stat.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Practice by Topic */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Practice by Topic</h2>
            <Link to="#" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium flex items-center transition-colors duration-300">
              View All Topics
              <ArrowLeft className="w-4 h-4 ml-1 rotate-180" />
            </Link>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Focus on specific data structures and algorithms</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {topicCategories.map((topic, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group cursor-pointer">
                <div className="text-center">
                  <div className="text-3xl mb-3">{topic.icon}</div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">{topic.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${topic.color} transition-all duration-300 hover:scale-105`}>
                    {topic.problems} problems
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interview Prep by Company */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Interview Prep by Company</h2>
            <Link to="#" className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium flex items-center transition-colors duration-300">
              View All Companies
              <ArrowLeft className="w-4 h-4 ml-1 rotate-180" />
            </Link>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mb-8">Practice questions from top tech companies</p>

          <div className="bg-gray-900 dark:bg-gray-800 rounded-2xl p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white mb-2">FAANG & Top Tech Companies</h3>
              <p className="text-gray-300">Practice questions frequently asked in interviews at top tech companies</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {topCompanies.map((company, index) => (
                <div key={index} className="bg-gray-800 dark:bg-gray-700 rounded-xl p-6 hover:bg-gray-700 dark:hover:bg-gray-600 transition-all duration-300 transform hover:scale-105 group cursor-pointer">
                  <div className="text-center">
                    <div className={`w-16 h-16 ${company.color} rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3`}>
                      <span className={`text-2xl font-bold ${company.textColor}`}>{company.logo}</span>
                    </div>
                    <h4 className="font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors duration-300">{company.name}</h4>
                    <p className="text-gray-400 text-sm mb-3">{company.problems} problems</p>
                    <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105">
                      View Questions
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <div className="flex flex-wrap justify-center gap-4 mb-4">
                {['Microsoft', 'Uber', 'Twitter', 'LinkedIn', 'Netflix'].map((company, index) => (
                  <button key={index} className="px-4 py-2 bg-gray-700 dark:bg-gray-600 text-gray-300 rounded-lg hover:bg-gray-600 dark:hover:bg-gray-500 transition-colors duration-300">
                    {company}
                  </button>
                ))}
              </div>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105">
                +740 more
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-8 hover:shadow-md transition-shadow duration-300">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 transition-colors duration-300 group-focus-within:text-blue-500" />
              <input
                type="text"
                placeholder="Search problems by title or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            
            <div className="flex flex-wrap gap-4">
              <select 
                className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
              >
                <option value="all">All Difficulty</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
              
              <select 
                className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="array">Array</option>
                <option value="string">String</option>
                <option value="linked list">Linked List</option>
                <option value="tree">Tree</option>
                <option value="graph">Graph</option>
              </select>

              <select 
                className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
              >
                <option value="all">All Companies</option>
                <option value="google">Google</option>
                <option value="amazon">Amazon</option>
                <option value="meta">Meta</option>
                <option value="apple">Apple</option>
                <option value="microsoft">Microsoft</option>
              </select>
              
              <button className="group flex items-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95">
                <Filter className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                Filter
              </button>
            </div>
          </div>
        </div>

        {/* Problems List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Problem
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Difficulty
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Solved
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Acceptance
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredProblems.map((problem) => (
                  <tr key={problem.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-300 group">
                    <td className="px-6 py-4">
                      <div className="flex items-start">
                        <div className="flex-1">
                          <div className="flex items-center">
                            <h3 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">{problem.title}</h3>
                            {problem.premium && (
                              <Star className="w-4 h-4 text-yellow-500 ml-2" />
                            )}
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{problem.description}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {problem.tags.map((tag, index) => (
                              <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 rounded text-xs transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-500">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center mt-2 space-x-2">
                            {problem.companies.slice(0, 3).map((company, index) => (
                              <span key={index} className="text-xs text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">
                                {company}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)} transition-all duration-300 hover:scale-105`}>
                        {problem.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {problem.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {problem.solved}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {problem.acceptance}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium transition-all duration-300 transform hover:scale-105">
                        Solve
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="px-8 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 hover:shadow-md active:scale-95">
            Load More Problems
          </button>
        </div>
      </div>
    </div>
  );
};

export default DSAProblems;