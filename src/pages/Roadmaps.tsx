import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Code, Database, Palette, Brain, Server, File as Mobile, CheckCircle, Clock, Users } from 'lucide-react';

const Roadmaps = () => {
  const roadmaps = [
    {
      id: 1,
      title: 'Full Stack Developer',
      description: 'Complete roadmap to become a full stack web developer with modern technologies',
      icon: Code,
      color: 'from-blue-500 to-blue-600',
      duration: '6-8 months',
      difficulty: 'Intermediate',
      students: '2.5K+',
      completion: 65,
      steps: 12,
      topics: ['HTML/CSS', 'JavaScript', 'React', 'Node.js', 'Databases', 'Deployment'],
      skills: ['Frontend Development', 'Backend Development', 'Database Design', 'API Development']
    },
    {
      id: 2,
      title: 'Data Science',
      description: 'Learn data science from basics to advanced machine learning and AI',
      icon: Brain,
      color: 'from-purple-500 to-purple-600',
      duration: '8-10 months',
      difficulty: 'Advanced',
      students: '1.8K+',
      completion: 23,
      steps: 15,
      topics: ['Python', 'Statistics', 'Machine Learning', 'Deep Learning', 'Data Visualization'],
      skills: ['Python Programming', 'Statistical Analysis', 'Machine Learning', 'Data Visualization']
    },
    {
      id: 3,
      title: 'Mobile App Development',
      description: 'Build cross-platform mobile apps using React Native and Flutter',
      icon: Mobile,
      color: 'from-green-500 to-green-600',
      duration: '5-7 months',
      difficulty: 'Intermediate',
      students: '1.2K+',
      completion: 0,
      steps: 10,
      topics: ['React Native', 'Flutter', 'Mobile UI/UX', 'App Store Deployment'],
      skills: ['React Native', 'Flutter', 'Mobile Development', 'App Store Publishing']
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      description: 'Master DevOps practices, CI/CD, and cloud technologies',
      icon: Server,
      color: 'from-orange-500 to-orange-600',
      duration: '6-8 months',
      difficulty: 'Advanced',
      students: '980+',
      completion: 0,
      steps: 11,
      topics: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Monitoring'],
      skills: ['Containerization', 'Cloud Platforms', 'CI/CD Pipelines', 'Infrastructure as Code']
    },
    {
      id: 5,
      title: 'UI/UX Designer',
      description: 'Learn design principles, user research, and modern design tools',
      icon: Palette,
      color: 'from-pink-500 to-pink-600',
      duration: '4-6 months',
      difficulty: 'Beginner',
      students: '1.5K+',
      completion: 0,
      steps: 8,
      topics: ['Design Principles', 'Figma', 'User Research', 'Prototyping'],
      skills: ['UI Design', 'UX Research', 'Prototyping', 'Design Systems']
    },
    {
      id: 6,
      title: 'Backend Developer',
      description: 'Focus on server-side development with modern frameworks and databases',
      icon: Database,
      color: 'from-indigo-500 to-indigo-600',
      duration: '5-7 months',
      difficulty: 'Intermediate',
      students: '1.1K+',
      completion: 0,
      steps: 9,
      topics: ['Node.js', 'Python', 'Databases', 'APIs', 'Security'],
      skills: ['Server Development', 'Database Management', 'API Design', 'Security']
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch(difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/learning"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Learning
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Career 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Roadmaps</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Step-by-step learning paths to master different tech roles. Each roadmap is designed by industry experts 
            and includes practical projects to build your portfolio.
          </p>
        </div>

        {/* Roadmaps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roadmaps.map((roadmap) => {
            const Icon = roadmap.icon;
            return (
              <div key={roadmap.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                {/* Header */}
                <div className={`bg-gradient-to-r ${roadmap.color} p-6 text-white`}>
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="w-8 h-8" />
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(roadmap.difficulty)}`}>
                      {roadmap.difficulty}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{roadmap.title}</h3>
                  <p className="text-sm opacity-90">{roadmap.description}</p>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Stats */}
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {roadmap.duration}
                    </div>
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-1" />
                      {roadmap.students}
                    </div>
                  </div>

                  {/* Progress */}
                  {roadmap.completion > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-gray-900">{roadmap.completion}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`bg-gradient-to-r ${roadmap.color} h-2 rounded-full transition-all`}
                          style={{ width: `${roadmap.completion}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{roadmap.steps} steps total</p>
                    </div>
                  )}

                  {/* Topics */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Key Topics</h4>
                    <div className="flex flex-wrap gap-1">
                      {roadmap.topics.slice(0, 4).map((topic, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                          {topic}
                        </span>
                      ))}
                      {roadmap.topics.length > 4 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                          +{roadmap.topics.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Skills You'll Learn</h4>
                    <div className="space-y-1">
                      {roadmap.skills.slice(0, 3).map((skill, index) => (
                        <div key={index} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-3 h-3 text-green-500 mr-2" />
                          {skill}
                        </div>
                      ))}
                      {roadmap.skills.length > 3 && (
                        <div className="text-xs text-gray-500">
                          +{roadmap.skills.length - 3} more skills
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  <button className={`w-full bg-gradient-to-r ${roadmap.color} text-white font-medium py-3 rounded-lg hover:shadow-lg transition-all transform hover:scale-105`}>
                    {roadmap.completion > 0 ? 'Continue Learning' : 'Start Learning'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-center text-white mt-16">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Choose a roadmap that aligns with your career goals and start building the skills 
            that will land you your dream job in tech.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors">
              Browse All Roadmaps
            </button>
            <button className="inline-flex items-center px-8 py-3 border border-white text-white font-medium rounded-lg hover:bg-white hover:text-blue-600 transition-colors">
              Get Career Advice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Roadmaps;