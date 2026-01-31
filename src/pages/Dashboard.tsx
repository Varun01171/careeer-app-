import React, { useState } from 'react';
import { User, Bookmark, FileText, TrendingUp, Calendar, Award, Target, Bell, Settings, Edit } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const { user, updateProfile, updatePreferences } = useAuth();

  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'saved-jobs', label: 'Saved Jobs', icon: Bookmark },
    { id: 'applications', label: 'Applications', icon: FileText },
    { id: 'progress', label: 'Learning Progress', icon: Target },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const stats = [
    { label: 'Jobs Applied', value: user?.stats.jobsApplied || 0, icon: FileText, color: 'from-blue-500 to-blue-600' },
    { label: 'Saved Jobs', value: user?.stats.savedJobs || 0, icon: Bookmark, color: 'from-green-500 to-green-600' },
    { label: 'DSA Problems Solved', value: user?.stats.dsaProblems || 0, icon: Award, color: 'from-purple-500 to-purple-600' },
    { label: 'Courses Completed', value: user?.stats.coursesCompleted || 0, icon: TrendingUp, color: 'from-orange-500 to-orange-600' },
  ];

  const recentActivity = [
    { type: 'application', message: 'Applied for Frontend Developer at Tech Corp', time: '2 hours ago' },
    { type: 'save', message: 'Saved Backend Developer at StartupXYZ', time: '1 day ago' },
    { type: 'solve', message: 'Solved "Two Sum" problem', time: '2 days ago' },
    { type: 'profile', message: 'Updated profile with new skills', time: '3 days ago' },
  ];

  const savedJobs = [
    {
      title: 'Frontend Developer',
      company: 'Tech Solutions Inc',
      location: 'Bangalore',
      salary: '₹4-6 LPA',
      type: 'Full-time',
      saved: '2 days ago'
    },
    {
      title: 'Python Developer Intern',
      company: 'DataCorp',
      location: 'Mumbai',
      salary: '₹20-30k/month',
      type: 'Internship',
      saved: '1 week ago'
    },
    {
      title: 'Full Stack Developer',
      company: 'WebTech Solutions',
      location: 'Remote',
      salary: '₹5-8 LPA',
      type: 'Full-time',
      saved: '1 week ago'
    }
  ];

  const applications = [
    {
      title: 'Frontend Developer',
      company: 'Tech Corp',
      appliedDate: '2024-01-15',
      status: 'Under Review',
      statusColor: 'bg-yellow-100 text-yellow-800'
    },
    {
      title: 'React Developer',
      company: 'StartupABC',
      appliedDate: '2024-01-12',
      status: 'Interview Scheduled',
      statusColor: 'bg-blue-100 text-blue-800'
    },
    {
      title: 'Software Engineer Intern',
      company: 'Big Tech Inc',
      appliedDate: '2024-01-08',
      status: 'Rejected',
      statusColor: 'bg-red-100 text-red-800'
    }
  ];

  const learningProgress = {
    dsaProblems: { solved: user?.stats.dsaProblems || 0, total: 500, percentage: ((user?.stats.dsaProblems || 0) / 500) * 100 },
    roadmaps: { completed: 2, total: 5, percentage: 40 },
    courses: { completed: user?.stats.coursesCompleted || 0, total: 8, percentage: ((user?.stats.coursesCompleted || 0) / 8) * 100 }
  };

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Welcome Message */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Welcome back, {user?.name}! 👋</h2>
        <p className="text-blue-100">
          You've made great progress on your career journey. Keep up the momentum!
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 group">
              <div className="w-2 h-2 bg-blue-500 rounded-full transition-all duration-300 group-hover:scale-125"></div>
              <div className="flex-1">
                <p className="text-gray-900 transition-colors duration-300 group-hover:text-blue-600">{activity.message}</p>
                <p className="text-sm text-gray-500 transition-colors duration-300 group-hover:text-gray-600">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSavedJobs = () => (
    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Saved Jobs</h3>
      <div className="space-y-4">
        {savedJobs.map((job, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm hover:border-gray-300 transition-all duration-300 transform hover:scale-105 group">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">{job.title}</h4>
                <p className="text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{job.company}</p>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                  <span className="transition-colors duration-300 group-hover:text-gray-600">{job.location}</span>
                  <span className="transition-colors duration-300 group-hover:text-gray-600">{job.salary}</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs transition-all duration-300 hover:scale-105">{job.type}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500 transition-colors duration-300 group-hover:text-gray-600">Saved {job.saved}</p>
                <button className="mt-2 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 active:scale-95">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderApplications = () => (
    <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Job Applications</h3>
      <div className="space-y-4">
        {applications.map((app, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm hover:border-gray-300 transition-all duration-300 transform hover:scale-105 group">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">{app.title}</h4>
                <p className="text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{app.company}</p>
                <p className="text-sm text-gray-500 transition-colors duration-300 group-hover:text-gray-600">Applied on {app.appliedDate}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${app.statusColor} transition-all duration-300 hover:scale-105`}>
                {app.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProgress = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Learning Progress</h3>
        
        <div className="space-y-6">
          <div className="group">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900 transition-colors duration-300 group-hover:text-blue-600">DSA Problems</span>
              <span className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{learningProgress.dsaProblems.solved}/{learningProgress.dsaProblems.total}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-out hover:bg-blue-700" 
                style={{ width: `${learningProgress.dsaProblems.percentage}%` }}
              ></div>
            </div>
          </div>
          
          <div className="group">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900 transition-colors duration-300 group-hover:text-green-600">Career Roadmaps</span>
              <span className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{learningProgress.roadmaps.completed}/{learningProgress.roadmaps.total}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-green-600 h-2 rounded-full transition-all duration-1000 ease-out hover:bg-green-700" 
                style={{ width: `${learningProgress.roadmaps.percentage}%` }}
              ></div>
            </div>
          </div>
          
          <div className="group">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900 transition-colors duration-300 group-hover:text-purple-600">Courses</span>
              <span className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{learningProgress.courses.completed}/{learningProgress.courses.total}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-purple-600 h-2 rounded-full transition-all duration-1000 ease-out hover:bg-purple-700" 
                style={{ width: `${learningProgress.courses.percentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Profile Information</h3>
          <button className="flex items-center px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors duration-300">
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </button>
        </div>
        
        <div className="space-y-6">
          <div className="flex items-center space-x-4 group">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 group-hover:shadow-lg overflow-hidden">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <User className="w-10 h-10 text-gray-500" />
              )}
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">{user?.name}</h4>
              <p className="text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{user?.email}</p>
              <p className="text-sm text-gray-500">Joined {new Date(user?.joinedDate || '').toLocaleDateString()}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
              <textarea 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300"
                rows={3}
                defaultValue={user?.profile.bio}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300"
                defaultValue={user?.profile.location}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Experience</label>
              <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300">
                <option value="Fresher">Fresher</option>
                <option value="0-1 years">0-1 years</option>
                <option value="1-2 years">1-2 years</option>
                <option value="2-3 years">2-3 years</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Education</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300"
                defaultValue={user?.profile.education}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
            <div className="flex flex-wrap gap-2">
              {user?.profile.skills?.map((skill, index) => (
                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {skill}
                </span>
              ))}
              <button className="px-3 py-1 border border-dashed border-gray-300 text-gray-600 rounded-full text-sm hover:border-blue-300 hover:text-blue-600 transition-colors duration-300">
                + Add Skill
              </button>
            </div>
          </div>
          
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 active:scale-95">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Notification Preferences</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Job Alerts</h4>
              <p className="text-sm text-gray-600">Get notified about new job opportunities</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                defaultChecked={user?.preferences.jobAlerts}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Newsletter</h4>
              <p className="text-sm text-gray-600">Weekly career tips and industry insights</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                defaultChecked={user?.preferences.newsletter}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Community Updates</h4>
              <p className="text-sm text-gray-600">Updates from the Placemint community</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                defaultChecked={user?.preferences.communityUpdates}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Account Settings</h3>
        
        <div className="space-y-4">
          <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-300">
            Change Password
          </button>
          <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-300">
            Download My Data
          </button>
          <button className="w-full text-left px-4 py-3 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-colors duration-300">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'saved-jobs': return renderSavedJobs();
      case 'applications': return renderApplications();
      case 'progress': return renderProgress();
      case 'profile': return renderProfile();
      case 'settings': return renderSettings();
      default: return renderOverview();
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user.name}! Here's your career progress.</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-blue-600 transition-all duration-300 transform hover:scale-110">
                <Bell className="w-6 h-6" />
              </button>
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all duration-300 transform hover:scale-110 overflow-hidden">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-6 h-6 text-white" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-all duration-300 transform hover:scale-105 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-5 h-5 transition-transform duration-300 hover:rotate-12" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default Dashboard;