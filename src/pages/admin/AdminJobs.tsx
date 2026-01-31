import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Eye, 
  MapPin, 
  Calendar,
  Users,
  Briefcase,
  TrendingUp,
  BarChart3,
  Download,
  Upload,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle
} from 'lucide-react';

const AdminJobs = () => {
  const [activeTab, setActiveTab] = useState('jobs');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created_at');

  const domains = [
    { id: 'all', name: 'All Domains' },
    { id: 'it', name: 'IT & Software' },
    { id: 'data-science', name: 'Data Science' },
    { id: 'design', name: 'Design & UX' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'sales', name: 'Sales' },
    { id: 'finance', name: 'Finance' },
    { id: 'hr', name: 'Human Resources' }
  ];

  const jobs = [
    {
      id: 1,
      title: 'Frontend Developer',
      company: 'Tech Solutions Inc',
      domain: 'it',
      location: 'Bangalore',
      type: 'Full-time',
      workMode: 'Remote',
      salary: '₹4-6 LPA',
      postedDate: '2024-01-15',
      applications: 45,
      views: 234,
      status: 'Active',
      priority: 'High',
      featured: true,
      expiryDate: '2024-02-15'
    },
    {
      id: 2,
      title: 'Data Scientist',
      company: 'DataCorp Technologies',
      domain: 'data-science',
      location: 'Mumbai',
      type: 'Full-time',
      workMode: 'Hybrid',
      salary: '₹6-9 LPA',
      postedDate: '2024-01-12',
      applications: 78,
      views: 456,
      status: 'Active',
      priority: 'Medium',
      featured: false,
      expiryDate: '2024-02-12'
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      company: 'Creative Studios',
      domain: 'design',
      location: 'Delhi',
      type: 'Full-time',
      workMode: 'On-site',
      salary: '₹3-5 LPA',
      postedDate: '2024-01-10',
      applications: 32,
      views: 189,
      status: 'Paused',
      priority: 'Low',
      featured: false,
      expiryDate: '2024-02-10'
    },
    {
      id: 4,
      title: 'Digital Marketing Specialist',
      company: 'Growth Marketing Co',
      domain: 'marketing',
      location: 'Hyderabad',
      type: 'Full-time',
      workMode: 'Remote',
      salary: '₹3-6 LPA',
      postedDate: '2024-01-08',
      applications: 89,
      views: 567,
      status: 'Expired',
      priority: 'Medium',
      featured: true,
      expiryDate: '2024-01-08'
    }
  ];

  const internships = [
    {
      id: 1,
      title: 'Frontend Development Intern',
      company: 'Tech Innovators',
      domain: 'it',
      location: 'Bangalore',
      duration: '3 months',
      workMode: 'Remote',
      stipend: '₹15,000-25,000',
      postedDate: '2024-01-18',
      applications: 23,
      views: 145,
      status: 'Active',
      priority: 'High',
      featured: false,
      expiryDate: '2024-02-18'
    },
    {
      id: 2,
      title: 'Data Science Intern',
      company: 'Analytics Hub',
      domain: 'data-science',
      location: 'Mumbai',
      duration: '6 months',
      workMode: 'Hybrid',
      stipend: '₹20,000-30,000',
      postedDate: '2024-01-16',
      applications: 45,
      views: 289,
      status: 'Active',
      priority: 'Medium',
      featured: true,
      expiryDate: '2024-02-16'
    }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Paused': return 'bg-yellow-100 text-yellow-800';
      case 'Expired': return 'bg-red-100 text-red-800';
      case 'Draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'Active': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'Paused': return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'Expired': return <XCircle className="w-4 h-4 text-red-600" />;
      case 'Draft': return <AlertTriangle className="w-4 h-4 text-gray-600" />;
      default: return <AlertTriangle className="w-4 h-4 text-gray-600" />;
    }
  };

  const currentData = activeTab === 'jobs' ? jobs : internships;
  const filteredData = currentData.filter(item => {
    const matchesDomain = selectedDomain === 'all' || item.domain === selectedDomain;
    const matchesStatus = statusFilter === 'all' || item.status.toLowerCase() === statusFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.company.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDomain && matchesStatus && matchesSearch;
  });

  const stats = [
    { 
      label: 'Total Listings', 
      value: currentData.length, 
      icon: Briefcase,
      change: '+12%',
      color: 'from-blue-500 to-blue-600'
    },
    { 
      label: 'Active', 
      value: currentData.filter(item => item.status === 'Active').length, 
      icon: CheckCircle,
      change: '+8%',
      color: 'from-green-500 to-green-600'
    },
    { 
      label: 'Total Applications', 
      value: currentData.reduce((sum, item) => sum + item.applications, 0), 
      icon: Users,
      change: '+15%',
      color: 'from-purple-500 to-purple-600'
    },
    { 
      label: 'Total Views', 
      value: currentData.reduce((sum, item) => sum + item.views, 0), 
      icon: Eye,
      change: '+22%',
      color: 'from-orange-500 to-orange-600'
    }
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
          <h2 className="text-xl font-bold text-gray-900">Jobs & Internships</h2>
        </div>
        <div className="p-6">
          <div className="space-y-2 mb-6">
            <button
              onClick={() => setActiveTab('jobs')}
              className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-300 ${
                activeTab === 'jobs' 
                  ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Jobs ({jobs.length})
            </button>
            <button
              onClick={() => setActiveTab('internships')}
              className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-300 ${
                activeTab === 'internships' 
                  ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Internships ({internships.length})
            </button>
          </div>

          <div className="space-y-2">
            <div className="text-sm text-gray-600 mb-2">Quick Actions</div>
            <button className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-all duration-300">
              Bulk Import
            </button>
            <button className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-all duration-300">
              Export Data
            </button>
            <button className="w-full text-left px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-blue-600 transition-all duration-300">
              Analytics Report
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Manage {activeTab === 'jobs' ? 'Jobs' : 'Internships'}
            </h1>
            <p className="text-gray-600">
              Add, edit, and manage {activeTab === 'jobs' ? 'job' : 'internship'} listings across all domains
            </p>
          </div>
          <div className="flex space-x-4">
            <button className="group flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105">
              <Upload className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:-translate-y-1" />
              Bulk Import
            </button>
            <button className="group flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-300 transform hover:scale-105">
              <Download className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:translate-y-1" />
              Export
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="group flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              <Plus className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-90" />
              Add {activeTab === 'jobs' ? 'Job' : 'Internship'}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group cursor-pointer">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">
                    {stat.change}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Advanced Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 hover:shadow-md transition-shadow duration-300">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 transition-colors duration-300 group-focus-within:text-blue-500" />
              <input
                type="text"
                placeholder={`Search ${activeTab} by title, company, or keywords...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300"
              />
            </div>
            <div className="flex flex-wrap gap-4">
              <select 
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 hover:shadow-sm"
              >
                {domains.map(domain => (
                  <option key={domain.id} value={domain.id}>{domain.name}</option>
                ))}
              </select>
              
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 hover:shadow-sm"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="expired">Expired</option>
                <option value="draft">Draft</option>
              </select>

              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 hover:shadow-sm"
              >
                <option value="created_at">Sort by Date</option>
                <option value="applications">Sort by Applications</option>
                <option value="views">Sort by Views</option>
                <option value="title">Sort by Title</option>
              </select>
              
              <button className="group flex items-center px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105">
                <Filter className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                More Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-gray-600">
            Showing {filteredData.length} of {currentData.length} {activeTab}
            {selectedDomain !== 'all' && (
              <span> in {domains.find(d => d.id === selectedDomain)?.name}</span>
            )}
          </div>
          <button className="flex items-center px-4 py-2 text-gray-600 hover:text-blue-600 transition-colors">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </button>
        </div>

        {/* Enhanced Listings Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {activeTab === 'jobs' ? 'Job' : 'Internship'} Details
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Company & Domain
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location & Mode
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Performance
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status & Priority
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-all duration-300 transform hover:scale-[1.01] group">
                    <td className="px-6 py-4">
                      <div className="flex items-start">
                        <div className="flex-1">
                          <div className="flex items-center">
                            <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                              {item.title}
                            </h3>
                            {item.featured && (
                              <span className="ml-2 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                                Featured
                              </span>
                            )}
                          </div>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            <Calendar className="w-3 h-3 mr-1" />
                            Posted {item.postedDate}
                          </div>
                          <div className="text-sm font-medium text-green-600 mt-1">
                            {activeTab === 'jobs' ? item.salary : item.stipend}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900 group-hover:text-gray-700 transition-colors duration-300">
                          {item.company}
                        </div>
                        <div className="text-xs text-gray-500 capitalize">
                          {domains.find(d => d.id === item.domain)?.name || item.domain}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-sm text-gray-900">
                        <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                        {item.location}
                      </div>
                      <div className="text-xs text-gray-500">{item.workMode}</div>
                      {activeTab === 'internships' && (
                        <div className="text-xs text-blue-600">{item.duration}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center text-sm">
                          <Users className="w-4 h-4 mr-1 text-gray-400" />
                          <span className="font-medium">{item.applications}</span>
                          <span className="text-gray-500 ml-1">applications</span>
                        </div>
                        <div className="flex items-center text-sm">
                          <Eye className="w-4 h-4 mr-1 text-gray-400" />
                          <span className="font-medium">{item.views}</span>
                          <span className="text-gray-500 ml-1">views</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <div className="flex items-center">
                          {getStatusIcon(item.status)}
                          <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)} transition-all duration-300 hover:scale-105`}>
                            {item.status}
                          </span>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(item.priority)}`}>
                          {item.priority} Priority
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300 transform hover:scale-110">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all duration-300 transform hover:scale-110">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-all duration-300 transform hover:scale-110">
                          <BarChart3 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300 transform hover:scale-110">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Enhanced Add Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">
                  Add New {activeTab === 'jobs' ? 'Job' : 'Internship'}
                </h2>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                    <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Domain</label>
                    <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      {domains.filter(d => d.id !== 'all').map(domain => (
                        <option key={domain.id} value={domain.id}>{domain.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Work Mode</label>
                    <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Remote</option>
                      <option>On-site</option>
                      <option>Hybrid</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {activeTab === 'jobs' ? 'Salary Range' : 'Stipend Range'}
                    </label>
                    <input type="text" placeholder="e.g., ₹4-6 LPA" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  {activeTab === 'internships' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                      <input type="text" placeholder="e.g., 3 months" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                    </div>
                  )}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea rows={6} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Requirements</label>
                  <textarea rows={4} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                </div>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="ml-2 text-sm text-gray-700">Featured Listing</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    <span className="ml-2 text-sm text-gray-700">Send to Newsletter</span>
                  </label>
                </div>
              </div>
              <div className="p-6 border-t border-gray-200 flex justify-end space-x-4">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  Save as Draft
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Publish {activeTab === 'jobs' ? 'Job' : 'Internship'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminJobs;