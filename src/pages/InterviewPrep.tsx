import React, { useState } from 'react';
import { 
  Brain, 
  MessageCircle, 
  FileText, 
  Video, 
  Clock, 
  Star, 
  Play, 
  CheckCircle,
  ArrowRight,
  Users,
  Target,
  Lightbulb,
  Award
} from 'lucide-react';

const InterviewPrep = () => {
  const [activeTab, setActiveTab] = useState('questions');

  const tabs = [
    { id: 'questions', label: 'Interview Questions', icon: MessageCircle },
    { id: 'mock', label: 'Mock Interviews', icon: Video },
    { id: 'tips', label: 'Tips & Strategies', icon: Lightbulb },
    { id: 'experiences', label: 'Company Experiences', icon: Users },
  ];

  const questionCategories = [
    {
      title: 'Technical Questions',
      icon: Brain,
      color: 'from-blue-500 to-blue-600',
      questions: [
        {
          question: 'Explain the difference between let, const, and var in JavaScript',
          difficulty: 'Easy',
          category: 'JavaScript',
          answer: 'var is function-scoped and can be redeclared, let is block-scoped and can be reassigned, const is block-scoped and cannot be reassigned.',
          tips: 'Practice with code examples and understand hoisting behavior.'
        },
        {
          question: 'What is the time complexity of binary search?',
          difficulty: 'Easy',
          category: 'Algorithms',
          answer: 'O(log n) - Binary search eliminates half of the search space in each iteration.',
          tips: 'Be able to implement binary search and explain why it\'s efficient.'
        },
        {
          question: 'Explain React hooks and their benefits',
          difficulty: 'Medium',
          category: 'React',
          answer: 'Hooks allow you to use state and lifecycle features in functional components, making code more reusable and easier to test.',
          tips: 'Know useState, useEffect, and custom hooks with practical examples.'
        }
      ]
    },
    {
      title: 'Behavioral Questions',
      icon: Users,
      color: 'from-green-500 to-green-600',
      questions: [
        {
          question: 'Tell me about a time you faced a challenging problem',
          difficulty: 'Medium',
          category: 'Problem Solving',
          answer: 'Use the STAR method: Situation, Task, Action, Result. Be specific and quantify your impact.',
          tips: 'Prepare 3-4 stories that showcase different skills and always end with lessons learned.'
        },
        {
          question: 'Why do you want to work here?',
          difficulty: 'Easy',
          category: 'Motivation',
          answer: 'Research the company thoroughly and connect their mission/values with your career goals.',
          tips: 'Show genuine interest and avoid generic answers. Mention specific projects or initiatives.'
        },
        {
          question: 'Describe a time you worked in a team',
          difficulty: 'Medium',
          category: 'Teamwork',
          answer: 'Highlight your collaboration skills, communication, and how you contributed to team success.',
          tips: 'Focus on your specific role and how you helped resolve conflicts or improved team dynamics.'
        }
      ]
    },
    {
      title: 'System Design',
      icon: Target,
      color: 'from-purple-500 to-purple-600',
      questions: [
        {
          question: 'Design a URL shortener like bit.ly',
          difficulty: 'Hard',
          category: 'System Design',
          answer: 'Start with requirements, then discuss database design, API endpoints, caching, and scaling strategies.',
          tips: 'Think about trade-offs, start simple, then add complexity. Discuss scalability and reliability.'
        },
        {
          question: 'How would you design a chat application?',
          difficulty: 'Hard',
          category: 'System Design',
          answer: 'Consider real-time messaging, user management, message storage, and notification systems.',
          tips: 'Discuss WebSockets, message queues, database partitioning, and mobile considerations.'
        }
      ]
    }
  ];

  const mockInterviews = [
    {
      title: 'Frontend Developer Mock Interview',
      duration: '45 minutes',
      difficulty: 'Intermediate',
      topics: ['React', 'JavaScript', 'CSS', 'Problem Solving'],
      rating: 4.8,
      participants: 1250,
      description: 'Comprehensive mock interview covering technical and behavioral questions for frontend roles.'
    },
    {
      title: 'Data Science Interview Simulation',
      duration: '60 minutes',
      difficulty: 'Advanced',
      topics: ['Python', 'Machine Learning', 'Statistics', 'Case Studies'],
      rating: 4.9,
      participants: 890,
      description: 'In-depth interview simulation with real data science problems and case studies.'
    },
    {
      title: 'Behavioral Interview Practice',
      duration: '30 minutes',
      difficulty: 'Beginner',
      topics: ['STAR Method', 'Leadership', 'Teamwork', 'Problem Solving'],
      rating: 4.7,
      participants: 2100,
      description: 'Practice common behavioral questions with AI feedback and improvement suggestions.'
    }
  ];

  const interviewTips = [
    {
      category: 'Before the Interview',
      tips: [
        'Research the company thoroughly - mission, values, recent news, and competitors',
        'Review the job description and prepare specific examples that match requirements',
        'Practice your elevator pitch and common questions out loud',
        'Prepare thoughtful questions to ask the interviewer',
        'Test your technology setup for virtual interviews',
        'Plan your route and arrive 10-15 minutes early for in-person interviews'
      ]
    },
    {
      category: 'During the Interview',
      tips: [
        'Make eye contact and maintain good posture',
        'Listen carefully to questions and ask for clarification if needed',
        'Use the STAR method for behavioral questions',
        'Think out loud during technical problems',
        'Show enthusiasm and genuine interest in the role',
        'Take notes and reference them when asking questions'
      ]
    },
    {
      category: 'After the Interview',
      tips: [
        'Send a thank-you email within 24 hours',
        'Reflect on what went well and areas for improvement',
        'Follow up appropriately if you don\'t hear back within the stated timeframe',
        'Continue applying to other positions while waiting',
        'Ask for feedback if you don\'t get the position',
        'Update your interview preparation based on the experience'
      ]
    }
  ];

  const companyExperiences = [
    {
      company: 'Google',
      role: 'Software Engineer',
      difficulty: 'Hard',
      rounds: 5,
      experience: 'Multiple coding rounds focusing on algorithms and system design. Behavioral questions about teamwork and leadership. Very thorough process but fair.',
      tips: 'Practice LeetCode medium/hard problems. Be ready to code on a whiteboard. Know your projects inside out.',
      rating: 4.2,
      author: 'Anonymous',
      date: '2 weeks ago'
    },
    {
      company: 'Microsoft',
      role: 'Frontend Developer',
      difficulty: 'Medium',
      rounds: 4,
      experience: 'Technical round with React questions, coding challenge, and system design discussion. Interviewers were friendly and provided hints.',
      tips: 'Focus on React fundamentals, state management, and performance optimization. Be prepared to discuss your projects in detail.',
      rating: 4.5,
      author: 'Anonymous',
      date: '1 month ago'
    },
    {
      company: 'Amazon',
      role: 'Data Scientist',
      difficulty: 'Hard',
      rounds: 6,
      experience: 'Heavy focus on behavioral questions using their leadership principles. Technical rounds covered statistics, ML algorithms, and case studies.',
      tips: 'Prepare stories for all 16 leadership principles. Know your statistics and ML fundamentals. Practice case study analysis.',
      rating: 4.0,
      author: 'Anonymous',
      date: '3 weeks ago'
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderQuestions = () => (
    <div className="space-y-8">
      {questionCategories.map((category, categoryIndex) => {
        const Icon = category.icon;
        return (
          <div key={categoryIndex} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className={`bg-gradient-to-r ${category.color} p-6 rounded-t-xl`}>
              <div className="flex items-center text-white">
                <Icon className="w-8 h-8 mr-3" />
                <h3 className="text-2xl font-bold">{category.title}</h3>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {category.questions.map((q, qIndex) => (
                <div key={qIndex} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-sm transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white flex-1 mr-4">{q.question}</h4>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(q.difficulty)}`}>
                        {q.difficulty}
                      </span>
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        {q.category}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-medium text-gray-900 dark:text-white mb-2">Sample Answer:</h5>
                      <p className="text-gray-700 dark:text-gray-300">{q.answer}</p>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-900 dark:text-white mb-2">Tips:</h5>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{q.tips}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderMockInterviews = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white text-center">
        <Video className="w-16 h-16 mx-auto mb-4 opacity-80" />
        <h2 className="text-3xl font-bold mb-4">Practice Makes Perfect</h2>
        <p className="text-xl text-blue-100 mb-6">
          Simulate real interview conditions with our AI-powered mock interviews
        </p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
          Start Mock Interview
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockInterviews.map((interview, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(interview.difficulty)}`}>
                  {interview.difficulty}
                </span>
                <div className="flex items-center text-yellow-500">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  <span className="text-sm font-medium">{interview.rating}</span>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{interview.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{interview.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <Clock className="w-4 h-4 mr-2" />
                  {interview.duration}
                </div>
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  <Users className="w-4 h-4 mr-2" />
                  {interview.participants} participants
                </div>
              </div>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {interview.topics.map((topic, topicIndex) => (
                  <span key={topicIndex} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs">
                    {topic}
                  </span>
                ))}
              </div>
              
              <button className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Play className="w-4 h-4 mr-2" />
                Start Interview
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTips = () => (
    <div className="space-y-8">
      {interviewTips.map((section, index) => (
        <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{section.category}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {section.tips.map((tip, tipIndex) => (
              <div key={tipIndex} className="flex items-start p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700 dark:text-gray-300">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderExperiences = () => (
    <div className="space-y-6">
      {companyExperiences.map((exp, index) => (
        <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{exp.company}</h3>
              <p className="text-gray-600 dark:text-gray-400">{exp.role}</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(exp.difficulty)}`}>
                {exp.difficulty}
              </span>
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                {exp.rounds} rounds
              </span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Experience:</h4>
              <p className="text-gray-700 dark:text-gray-300">{exp.experience}</p>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Tips:</h4>
              <p className="text-gray-600 dark:text-gray-400">{exp.tips}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center">
              <div className="flex items-center text-yellow-500 mr-4">
                <Star className="w-4 h-4 fill-current mr-1" />
                <span className="text-sm font-medium">{exp.rating}</span>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">by {exp.author}</span>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">{exp.date}</span>
          </div>
        </div>
      ))}
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'questions': return renderQuestions();
      case 'mock': return renderMockInterviews();
      case 'tips': return renderTips();
      case 'experiences': return renderExperiences();
      default: return renderQuestions();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Interview Preparation 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Toolkit</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Master your interviews with comprehensive preparation resources, practice questions, 
            mock interviews, and real company experiences.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Practice Questions', value: '500+', icon: MessageCircle },
            { label: 'Mock Interviews', value: '50+', icon: Video },
            { label: 'Company Experiences', value: '200+', icon: Users },
            { label: 'Success Rate', value: '85%', icon: Award }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg mb-4">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="-mb-px flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {renderTabContent()}

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-center text-white">
          <Brain className="w-16 h-16 mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">Ready to Ace Your Interviews?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Start practicing today and increase your chances of landing your dream job.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group inline-flex items-center px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
              Start Mock Interview
              <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button className="inline-flex items-center px-8 py-3 border border-white text-white font-medium rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105">
              Browse Questions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPrep;