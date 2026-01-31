import React, { useState } from 'react';
import { Plus, Search, Filter, Calendar, MapPin, Building, ExternalLink, Edit, Trash2, Eye } from 'lucide-react';

const JobTracker = () => {
  const [applications, setApplications] = useState([
    {
      id: 1,
      company: 'Google',
      position: 'Software Engineer',
      location: 'Bangalore',
      appliedDate: '2024-01-15',
      status: 'Interview Scheduled',
      statusColor: 'bg-blue-100 text-blue-800',
      salary: '₹25-30 LPA',
      notes: 'Technical interview on Friday',
      jobUrl: 'https://careers.google.com',
      nextStep: 'Prepare for system design round'
    },
    {
      id: 2,
      company: 'Microsoft',
      position: 'Frontend Developer',
      location: 'Hyderabad',
      appliedDate: '2024-01-12',
      status: 'Under Review',
      statusColor: 'bg-yellow-100 text-yellow-800',
      salary: '₹20-25 LPA',
      notes: 'Applied through referral',
      jobUrl: 'https://careers.microsoft.com',
      nextStep: 'Wait for HR response'
    },
    {
      id: 3,
      company: 'Amazon',
      position: 'Data Scientist',
      location: 'Mumbai',
      appliedDate: '2024-01-08',
      status: 'Rejected',
      statusColor: 'bg-red-100 text-red-800',
      salary: '₹22-28 LPA',
      notes: 'Need to improve ML skills',
      jobUrl: 'https://amazon.jobs',
      nextStep: 'Apply for similar roles'
    },
    {
      id: 4,
      company: 'Flipkart',
      position: 'Product Manager',
      location: 'Bangalore',
      appliedDate: '2024-01-20',
      status: 'Applied',
      statusColor: 'bg-gray-100 text-gray-800',
      salary: '₹18-22 LPA',
      notes: 'Waiting for response',
      jobUrl: 'https://flipkart.com/careers',
      nextStep: 'Follow up next week'
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const statusOptions = [
    { value: 'applied', label: 'Applied', color: 'bg-gray-100 text-gray-800' },
    { value: 'under-review', label: 'Under Review', color: 'bg-yellow-100 text-yellow-800' },
    { value: 'interview-scheduled', label: 'Interview Scheduled', color: 'bg-blue-100 text-blue-800' },
    { value: 'offer-received', label: 'Offer Received', color: 'bg-green-100 text-green-800' },
    { value: 'rejected', label: 'Rejected', color: 'bg-red-100 text-red-800' }
  ];

  const stats = [
    { label: 'Total Applications', value: applications.length, color: 'from-blue-500 to-blue-600' },
    { label: 'Under Review', value: applications.filter(app => app.status === 'Under Review').length, color: 'from-yellow-500 to-yellow-600' },
    { label: 'Interviews', value: applications.filter(app => app.status === 'Interview Scheduled').length, color: 'from-green-500 to-green-600' },
    { label: 'Response Rate', value: '75%', color: 'from-purple-500 to-purple-600' }
  ];

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status.toLowerCase().replace(' ', '-') === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Job Application 
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Tracker</span>
            </h1>
            <p className="text-gray-600">Keep track of all your job applications in one place</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="group flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
          >
            <Plus className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:rotate-90" />
            Add Application
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group cursor-pointer">
              <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg mb-4 transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3`}>
                <div className="w-6 h-6 bg-white rounded opacity-80"></div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1 transition-colors duration-300 group-hover:text-blue-600">{stat.value}</div>
              <div className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 hover:shadow-md transition-shadow duration-300">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 transition-colors duration-300 group-focus-within:text-blue-500" />
              <input
                type="text"
                placeholder="Search by company or position..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 hover:shadow-sm"
            >
              <option value="all">All Status</option>
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApplications.map((application) => (
            <div key={application.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 transform hover:scale-[1.01] hover:-translate-y-1 group">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-1 transition-colors duration-300 group-hover:text-blue-600">
                        {application.position}
                      </h3>
                      <div className="flex items-center space-x-4 text-gray-600 mb-2">
                        <div className="flex items-center transition-colors duration-300 group-hover:text-gray-700">
                          <Building className="w-4 h-4 mr-1" />
                          {application.company}
                        </div>
                        <div className="flex items-center transition-colors duration-300 group-hover:text-gray-700">
                          <MapPin className="w-4 h-4 mr-1" />
                          {application.location}
                        </div>
                        <div className="flex items-center transition-colors duration-300 group-hover:text-gray-700">
                          <Calendar className="w-4 h-4 mr-1" />
                          {application.appliedDate}
                        </div>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${application.statusColor} transition-all duration-300 hover:scale-105`}>
                      {application.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Salary Range</p>
                      <p className="font-semibold text-green-600">{application.salary}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Next Step</p>
                      <p className="font-medium text-gray-900">{application.nextStep}</p>
                    </div>
                  </div>

                  {application.notes && (
                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-1">Notes</p>
                      <p className="text-gray-800 bg-gray-50 p-3 rounded-lg">{application.notes}</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2 mt-4 lg:mt-0 lg:ml-6">
                  <a
                    href={application.jobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 transform hover:scale-105 hover:shadow-md active:scale-95"
                  >
                    <ExternalLink className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    View Job
                  </a>
                  <button className="flex items-center justify-center px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 transform hover:scale-105 hover:shadow-md active:scale-95">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </button>
                  <button className="flex items-center justify-center px-4 py-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50 hover:border-red-300 transition-all duration-300 transform hover:scale-105 hover:shadow-md active:scale-95">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredApplications.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No applications found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or add your first application</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Your First Application
            </button>
          </div>
        )}

        {/* Add Application Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900">Add New Application</h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
                    <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Position</label>
                    <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                    <input type="text" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Applied Date</label>
                    <input type="date" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      {statusOptions.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range</label>
                    <input type="text" placeholder="e.g., ₹10-15 LPA" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Job URL</label>
                  <input type="url" className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea rows={3} className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"></textarea>
                </div>
              </div>
              <div className="p-6 border-t border-gray-200 flex justify-end space-x-4">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Application
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobTracker;