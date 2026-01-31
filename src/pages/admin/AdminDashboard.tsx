import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  BookOpen, 
  Users, 
  BarChart3, 
  Settings,
  DollarSign,
  TrendingUp,
  Eye,
  Plus,
  Calendar,
  Search,
  Filter,
  Download,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Clock,
  Globe,
  Smartphone,
  Monitor,
  FileText
} from 'lucide-react';

const AdminDashboard = () => {
  const location = useLocation();
  const [timeRange, setTimeRange] = useState('30d');
  
  const sidebarItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Jobs & Internships', href: '/admin/jobs', icon: Briefcase },
    { name: 'Courses & Content', href: '/admin/courses', icon: BookOpen },
    { name: 'Users', href: '/admin/users', icon: Users },
    { name: 'Pricing', href: '/admin/pricing', icon: DollarSign },
    { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  const stats = [
    { 
      label: 'Total Jobs', 
      value: '1,245', 
      change: '+12%', 
      changeType: 'positive',
      icon: Briefcase,
      color: 'from-blue-500 to-blue-600',
      subtext: '89 active today'
    },
    { 
      label: 'Active Users', 
      value: '12,450', 
      change: '+8%', 
      changeType: 'positive',
      icon: Users,
      color: 'from-green-500 to-green-600',
      subtext: '2,340 online now'
    },
    { 
      label: 'Course Enrollments', 
      value: '3,280', 
      change: '+15%', 
      changeType: 'positive',
      icon: BookOpen,
      color: 'from-purple-500 to-purple-600',
      subtext: '156 this week'
    },
    { 
      label: 'Monthly Revenue', 
      value: '₹2.4L', 
      change: '+22%', 
      changeType: 'positive',
      icon: TrendingUp,
      color: 'from-orange-500 to-orange-600',
      subtext: '₹89K this week'
    }
  ];

  const recentActivities = [
    { 
      type: 'job', 
      message: 'New job posted: Frontend Developer at TechCorp', 
      time: '2 hours ago',
      status: 'success',
      user: 'Admin'
    },
    { 
      type: 'user', 
      message: '25 new user registrations today', 
      time: '4 hours ago',
      status: 'info',
      user: 'System'
    },
    { 
      type: 'course', 
      message: 'React Masterclass course updated', 
      time: '6 hours ago',
      status: 'warning',
      user: 'John Doe'
    },
    { 
      type: 'application', 
      message: '150 new job applications received', 
      time: '8 hours ago',
      status: 'success',
      user: 'System'
    },
    { 
      type: 'review', 
      message: '12 resume reviews completed', 
      time: '1 day ago',
      status: 'info',
      user: 'AI System'
    }
  ];

  const quickActions = [
    { name: 'Add New Job', icon: Plus, href: '/admin/jobs', color: 'from-blue-500 to-blue-600', description: 'Post new job listing' },
    { name: 'Create Course', icon: BookOpen, href: '/admin/courses', color: 'from-purple-500 to-purple-600', description: 'Add learning content' },
    { name: 'Manage Pricing', icon: DollarSign, href: '/admin/pricing', color: 'from-green-500 to-green-600', description: 'Update subscription plans' },
    { name: 'View Analytics', icon: BarChart3, href: '/admin/analytics', color: 'from-orange-500 to-orange-600', description: 'Detailed insights' }
  ];

  const systemHealth = [
    { name: 'API Response Time', value: '245ms', status: 'good', trend: 'down' },
    { name: 'Database Performance', value: '98.5%', status: 'excellent', trend: 'up' },
    { name: 'Server Uptime', value: '99.9%', status: 'excellent', trend: 'stable' },
    { name: 'Error Rate', value: '0.02%', status: 'good', trend: 'down' }
  ];

  const trafficSources = [
    { source: 'Direct', percentage: 45, visitors: '5,400', color: 'bg-blue-500' },
    { source: 'Google Search', percentage: 30, visitors: '3,600', color: 'bg-green-500' },
    { source: 'Social Media', percentage: 15, visitors: '1,800', color: 'bg-purple-500' },
    { source: 'Referrals', percentage: 10, visitors: '1,200', color: 'bg-orange-500' }
  ];

  const deviceStats = [
    { device: 'Mobile', percentage: 65, icon: Smartphone },
    { device: 'Desktop', percentage: 30, icon: Monitor },
    { device: 'Tablet', percentage: 5, icon: Globe }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'text-green-600 bg-green-100';
      case 'good': return 'text-blue-600 bg-blue-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'job': return <Briefcase className="w-4 h-4" />;
      case 'user': return <Users className="w-4 h-4" />;
      case 'course': return <BookOpen className="w-4 h-4" />;
      case 'application': return <FileText className="w-4 h-4" />;
      case 'review': return <Eye className="w-4 h-4" />;
      default: return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Admin Panel
          </h2>
          <p className="text-sm text-gray-600 mt-1">Comprehensive Control Center</p>
        </div>
        <nav className="mt-6">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-6 py-3 text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  isActive(item.href)
                    ? 'text-blue-600 bg-blue-50 border-r-2 border-blue-600'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="w-5 h-5 mr-3 transition-transform duration-300 hover:rotate-12" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
            <p className="text-gray-600">Welcome back! Here's what's happening with your platform.</p>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">This year</option>
            </select>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </button>
            <button className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                    stat.changeType === 'positive' ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600 mb-1">{stat.value}</p>
                  <p className="text-xs text-gray-500">{stat.subtext}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 hover:shadow-md transition-shadow duration-300">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link
                  key={index}
                  to={action.href}
                  className="group flex flex-col items-center p-6 border border-gray-200 rounded-lg hover:shadow-md hover:border-gray-300 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center mb-3 transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300 text-center">
                    {action.name}
                  </span>
                  <span className="text-xs text-gray-500 text-center mt-1">
                    {action.description}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* System Health */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <h2 className="text-xl font-bold text-gray-900 mb-6">System Health</h2>
            <div className="space-y-4">
              {systemHealth.map((metric, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300">
                  <div>
                    <div className="font-medium text-gray-900">{metric.name}</div>
                    <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(metric.status)}`}>
                      {metric.status}
                    </span>
                    <div className={`w-2 h-2 rounded-full ${
                      metric.trend === 'up' ? 'bg-green-500' : 
                      metric.trend === 'down' ? 'bg-red-500' : 'bg-gray-500'
                    }`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Traffic Sources */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Traffic Sources</h2>
            <div className="space-y-4">
              {trafficSources.map((source, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${source.color}`}></div>
                    <span className="font-medium text-gray-900">{source.source}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">{source.visitors}</span>
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${source.color} transition-all duration-1000 ease-out`}
                        style={{ width: `${source.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-10">{source.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 group">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.status === 'success' ? 'bg-green-100 text-green-600' :
                    activity.status === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                    activity.status === 'info' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                  } transition-all duration-300 group-hover:scale-110`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 transition-colors duration-300 group-hover:text-blue-600">{activity.message}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <p className="text-sm text-gray-500 transition-colors duration-300 group-hover:text-gray-600">{activity.time}</p>
                      <span className="text-gray-300">•</span>
                      <p className="text-sm text-gray-500">{activity.user}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Device Analytics */}
          <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Device Analytics</h2>
            <div className="space-y-6">
              {deviceStats.map((device, index) => {
                const Icon = device.icon;
                return (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Icon className="w-5 h-5 text-gray-600" />
                      <span className="font-medium text-gray-900">{device.device}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${device.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900 w-10">{device.percentage}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center mb-2">
                <Smartphone className="w-5 h-5 text-blue-600 mr-2" />
                <span className="font-medium text-blue-900">Mobile Optimization</span>
              </div>
              <p className="text-sm text-blue-800">
                65% of users access from mobile devices. Ensure optimal mobile experience for better engagement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;