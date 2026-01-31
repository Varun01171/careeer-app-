import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  Users, 
  UserCheck, 
  UserX, 
  Mail,
  Calendar,
  MapPin,
  Briefcase,
  Eye,
  Ban,
  CheckCircle,
  Loader2,
  AlertTriangle
} from 'lucide-react';
import { dbHelpers } from '../../lib/supabase';
import { Profile } from '../../lib/supabase'; // Assuming Profile type is exported

const AdminUsers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        const fetchedUsers = await dbHelpers.getAllProfiles();
        setUsers(fetchedUsers);
      } catch (err) {
        console.error("Failed to fetch users:", err);
        setError("Failed to load users. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleToggleAdmin = async (userId: string, currentStatus: boolean) => {
    if (window.confirm(`Are you sure you want to ${currentStatus ? 'revoke admin from' : 'grant admin to'} this user?`)) {
      try {
        await dbHelpers.updateUserAdminStatus(userId, !currentStatus);
        setUsers(prevUsers => 
          prevUsers.map(user => 
            user.id === userId ? { ...user, is_admin: !currentStatus } : user
          )
        );
      } catch (err) {
        console.error("Failed to update admin status:", err);
        setError("Failed to update admin status. Please try again.");
      }
    }
  };

  const handleDeleteUser = async (userId: string, userName: string) => {
    if (window.confirm(`Are you sure you want to delete user ${userName}? This action cannot be undone.`)) {
      try {
        await dbHelpers.deleteUserProfile(userId);
        setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
      } catch (err) {
        console.error("Failed to delete user:", err);
        setError("Failed to delete user. Please try again.");
      }
    }
  };

  const stats = [
    { 
      label: 'Total Users', 
      value: users.length.toLocaleString(), 
      icon: Users, 
      color: 'from-blue-500 to-blue-600' 
    },
    { 
      label: 'Admin Users', 
      value: users.filter(u => u.is_admin).length.toLocaleString(), 
      icon: UserCheck, 
      color: 'from-green-500 to-green-600' 
    },
    { 
      label: 'New This Month', 
      value: users.filter(u => {
        const joinDate = new Date(u.created_at);
        const now = new Date();
        return joinDate.getMonth() === now.getMonth() && joinDate.getFullYear() === now.getFullYear();
      }).length.toLocaleString(), 
      icon: Calendar, 
      color: 'from-purple-500 to-purple-600' 
    },
    { 
      label: 'Non-Admin Users', 
      value: users.filter(u => !u.is_admin).length.toLocaleString(), 
      icon: UserX, 
      color: 'from-red-500 to-red-600' 
    }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Inactive': return 'bg-yellow-100 text-yellow-800';
      case 'Suspended': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleColor = (isAdmin: boolean) => {
    return isAdmin ? 'bg-orange-100 text-orange-800' : 'bg-blue-100 text-blue-800';
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    // For status filter, we'll need to define what 'Active', 'Inactive', 'Suspended' mean based on your data
    // For now, we'll just filter by admin status as a placeholder for 'status'
    const matchesStatus = statusFilter === 'all' || 
                          (statusFilter === 'active' && !user.is_admin) || // Assuming non-admin are 'active' users
                          (statusFilter === 'admin' && user.is_admin); // Filter for admin users
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
        <p className="ml-4 text-gray-600">Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-red-600 mx-auto mb-4" />
          <p className="text-red-600">{error}</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg">
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <Link to="/admin" className="flex items-center text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h2 className="text-xl font-bold text-gray-900">User Management</h2>
        </div>
        <div className="p-6">
          <div className="space-y-2">
            <div className="text-sm text-gray-600 mb-2">User Types</div>
            {['All Users', 'Admin', 'Non-Admin'].map((type) => (
              <button
                key={type}
                onClick={() => setStatusFilter(type.toLowerCase().replace(' ', '-'))}
                className={`w-full text-left px-4 py-2 rounded-lg transition-all duration-300 ${
                  statusFilter === type.toLowerCase().replace(' ', '-')
                    ? 'bg-blue-50 text-blue-600 border border-blue-200'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
          <p className="text-gray-600">Manage and monitor all platform users</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 transition-colors duration-300 group-hover:text-gray-700">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 hover:shadow-md transition-shadow duration-300">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 transition-colors duration-300 group-focus-within:text-blue-500" />
              <input
                type="text"
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300"
            >
              <option value="all">All Status</option>
              <option value="admin">Admin</option>
              <option value="non-admin">Non-Admin</option>
            </select>
            <button className="group flex items-center px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105">
              <Filter className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
              More Filters
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Activity
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Join Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-all duration-300 transform hover:scale-[1.01] group">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <img
                          src={user.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                          alt={user.name}
                          className="w-10 h-10 rounded-full object-cover mr-4 transition-all duration-300 transform group-hover:scale-110 group-hover:shadow-lg"
                        />
                        <div>
                          <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                            {user.name}
                          </h3>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            <Mail className="w-3 h-3 mr-1" />
                            {user.email}
                          </div>
                          {user.location && (
                            <div className="flex items-center text-xs text-gray-500 mt-1">
                              <MapPin className="w-3 h-3 mr-1" />
                              {user.location}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.is_admin)} transition-all duration-300 hover:scale-105`}>
                        {user.is_admin ? 'Admin' : 'User'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {/* Assuming 'Active' for all fetched users for now */}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor('Active')} transition-all duration-300 hover:scale-105`}>
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        <div className="flex items-center mb-1">
                          <Briefcase className="w-3 h-3 mr-1 text-gray-400" />
                          {/* Mock data for now */}
                          {Math.floor(Math.random() * 20)} jobs applied
                        </div>
                        <div className="flex items-center">
                          <Users className="w-3 h-3 mr-1 text-gray-400" />
                          {/* Mock data for now */}
                          {Math.floor(Math.random() * 10)} courses enrolled
                        </div>
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Last active: {new Date(user.updated_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-sm text-gray-900">
                        <Calendar className="w-4 h-4 mr-1 text-gray-400" />
                        {new Date(user.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300 transform hover:scale-110">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleToggleAdmin(user.id, user.is_admin)}
                          className={`p-2 rounded-lg transition-all duration-300 transform hover:scale-110 ${
                            user.is_admin ? 'text-red-600 hover:bg-red-50' : 'text-green-600 hover:bg-green-50'
                          }`}
                        >
                          {user.is_admin ? <Ban className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                        </button>
                        <button 
                          onClick={() => handleDeleteUser(user.id, user.name)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                        >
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

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No users found</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
