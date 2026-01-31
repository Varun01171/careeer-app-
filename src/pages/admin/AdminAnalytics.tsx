import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  TrendingUp, 
  Users, 
  Briefcase, 
  BookOpen,
  Calendar,
  Download,
  Eye,
  MousePointer,
  Clock
} from 'lucide-react';

const AdminAnalytics = () => {
  const overviewStats = [
    { 
      label: 'Total Page Views', 
      value: '125,430', 
      change: '+12.5%', 
      changeType: 'positive',
      icon: Eye,
      color: 'from-blue-500 to-blue-600'
    },
    { 
      label: 'Unique Visitors', 
      value: '45,280', 
      change: '+8.2%', 
      changeType: 'positive',
      icon: Users,
      color: 'from-green-500 to-green-600'
    },
    { 
      label: 'Job Applications', 
      value: '3,240', 
      change: '+15.7%', 
      changeType: 'positive',
      icon: Briefcase,
      color: 'from-purple-500 to-purple-600'
    },
    { 
      label: 'Course Enrollments', 
      value: '1,890', 
      change: '+22.1%', 
      changeType: 'positive',
      icon: BookOpen,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  const topPages = [
    { page: '/jobs', views: 25430, percentage: 20.3 },
    { page: '/learning', views: 18920, percentage: 15.1 },
    { page: '/dashboard', views: 15680, percentage: 12.5 },
    { page: '/community', views: 12340, percentage: 9.8 },
    { page: '/internships', views: 10890, percentage: 8.7 }
  ];

  const userEngagement = [
    { metric: 'Average Session Duration', value: '4m 32s', change: '+5.2%' },
    { metric: 'Bounce Rate', value: '32.4%', change: '-2.1%' },
    { metric: 'Pages per Session', value: '3.8', change: '+8.7%' },
    { metric: 'Return Visitor Rate', value: '68.2%', change: '+12.3%' }
  ];

  const recentActivity = [
    { type: 'job_application', message: '150 new job applications in the last 24 hours', time: '2 hours ago' },
    { type: 'user_signup', message: '45 new user registrations today', time: '4 hours ago' },
    { type: 'course_enrollment', message: '28 new course enrollments', time: '6 hours ago' },
    { type: 'page_view', message: 'Peak traffic: 2,340 concurrent users', time: '8 hours ago' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <Link to="/admin" className="flex items-center text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h2 className="text-xl font-bold text-gray-900">Analytics</h2>
        </div>
        <div className="p-6">
          <div className="space-y-2">
            <div className="text-sm text-gray-600 mb-2">Reports</div>
            {['Overview', 'User Behavior', 'Job Analytics', 'Course Performance', 'Revenue'].map((report) => (
              <button
                key={report}
                className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-all duration-300"
              >
                {report}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
            <p className="text-gray-600">Track your platform's performance and user engagement</p>
          </div>
          <div className="flex space-x-4">
            <select className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Last 30 days</option>
              <option>Last 7 days</option>
              <option>Last 90 days</option>
              <option>This year</option>
            </select>
            <button className="group flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105">
              <Download className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:-translate-y-1" />
              Export Report
            </button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {overviewStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">{stat.value}</p>
                    <p className={`text-sm font-medium ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    } transition-colors duration-300 group-hover:scale-110`}>
                      {stat.change} from last month
                    </p>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Traffic Chart Placeholder */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Traffic Overview</h2>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Page Views</span>
                <div className="w-3 h-3 bg-green-500 rounded-full ml-4"></div>
                <span className="text-sm text-gray-600">Unique Visitors</span>
              </div>
            </div>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                <p className="text-gray-600">Traffic chart will be displayed here</p>
              </div>
            </div>
          </div>

          {/* Top Pages */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Top Pages</h2>
            <div className="space-y-4">
              {topPages.map((page, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 group">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 transition-all duration-300 group-hover:scale-110">
                      <span className="text-blue-600 font-medium text-sm">{index + 1}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{page.page}</p>
                      <p className="text-sm text-gray-500">{page.views.toLocaleString()} views</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">{page.percentage}%</p>
                    <div className="w-16 bg-gray-200 rounded-full h-2 mt-1">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${page.percentage * 4}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Engagement */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <h2 className="text-xl font-bold text-gray-900 mb-6">User Engagement</h2>
            <div className="space-y-4">
              {userEngagement.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-sm hover:border-gray-300 transition-all duration-300 transform hover:scale-105 group">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center mr-3 transition-all duration-300 group-hover:scale-110">
                      {index === 0 && <Clock className="w-5 h-5 text-blue-600" />}
                      {index === 1 && <MousePointer className="w-5 h-5 text-blue-600" />}
                      {index === 2 && <Eye className="w-5 h-5 text-blue-600" />}
                      {index === 3 && <Users className="w-5 h-5 text-blue-600" />}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300">{metric.metric}</p>
                      <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-sm font-medium ${
                      metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 group">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 transition-all duration-300 group-hover:scale-125"></div>
                  <div className="flex-1">
                    <p className="text-gray-900 transition-colors duration-300 group-hover:text-blue-600">{activity.message}</p>
                    <p className="text-sm text-gray-500 transition-colors duration-300 group-hover:text-gray-600">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;