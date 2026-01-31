import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, Briefcase, Clock, ExternalLink, Bookmark, Users, GraduationCap, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { dbHelpers } from '../lib/supabase';

const Internships = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    location: '',
    duration: '',
    workMode: '',
    techStack: ''
  });

  const internships = [
    {
      id: 1,
      title: 'Frontend Development Intern',
      company: 'Tech Innovators',
      logo: 'https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      location: 'Bangalore',
      workMode: 'Remote',
      duration: '3 months',
      stipend: '₹15,000 - ₹25,000',
      techStack: ['React', 'JavaScript', 'CSS'],
      postedDate: '1 day ago',
      applicants: 23,
      startDate: 'Immediate',
      type: 'Paid'
    },
    {
      id: 2,
      title: 'Data Science Intern',
      company: 'Analytics Hub',
      logo: 'https://images.pexels.com/photos/3183195/pexels-photo-3183195.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      location: 'Mumbai',
      workMode: 'Hybrid',
      duration: '6 months',
      stipend: '₹20,000 - ₹30,000',
      techStack: ['Python', 'Machine Learning', 'SQL'],
      postedDate: '2 days ago',
      applicants: 45,
      startDate: 'Next Month',
      type: 'Paid'
    },
    {
      id: 3,
      title: 'Mobile App Development Intern',
      company: 'AppCraft Studios',
      logo: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      location: 'Hyderabad',
      workMode: 'On-site',
      duration: '4 months',
      stipend: '₹12,000 - ₹20,000',
      techStack: ['React Native', 'Flutter', 'Firebase'],
      postedDate: '3 days ago',
      applicants: 18,
      startDate: 'Flexible',
      type: 'Paid'
    },
    {
      id: 4,
      title: 'Backend Development Intern',
      company: 'ServerTech Solutions',
      logo: 'https://images.pexels.com/photos/3183199/pexels-photo-3183199.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      location: 'Delhi',
      workMode: 'Remote',
      duration: '3 months',
      stipend: '₹18,000 - ₹28,000',
      techStack: ['Node.js', 'Express', 'MongoDB'],
      postedDate: '4 days ago',
      applicants: 34,
      startDate: 'Immediate',
      type: 'Paid'
    },
    {
      id: 5,
      title: 'UI/UX Design Intern',
      company: 'Creative Minds',
      logo: 'https://images.pexels.com/photos/3183201/pexels-photo-3183201.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      location: 'Pune',
      workMode: 'Hybrid',
      duration: '2 months',
      stipend: '₹10,000 - ₹18,000',
      techStack: ['Figma', 'Adobe XD', 'Sketch'],
      postedDate: '5 days ago',
      applicants: 27,
      startDate: 'Next Week',
      type: 'Paid'
    },
    {
      id: 6,
      title: 'Content Writing Intern',
      company: 'Digital Marketing Pro',
      logo: 'https://images.pexels.com/photos/3183203/pexels-photo-3183203.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      location: 'Chennai',
      workMode: 'Remote',
      duration: '3 months',
      stipend: '₹8,000 - ₹15,000',
      techStack: ['SEO', 'Content Strategy', 'WordPress'],
      postedDate: '1 week ago',
      applicants: 41,
      startDate: 'Flexible',
      type: 'Paid'
    }
  ];

  const getTypeColor = (type: string) => {
    return type === 'Paid' 
      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' 
      : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
  };

  const getWorkModeColor = (mode: string) => {
    switch(mode) {
      case 'Remote': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'Hybrid': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const handleApplyClick = async (internshipId: string) => {
    try {
      console.log('Apply button clicked for internship ID:', internshipId);
      console.log('Current user:', user);
      console.log('Navigating to:', `/jobs/${internshipId}/apply`);
      
      // Log the internship view/application intent
      await dbHelpers.logJobView(user?.id || null, internshipId);
      console.log('Internship view logged successfully');
      
      // Navigate to application page (using same job application page for consistency)
      navigate(`/jobs/${internshipId}/apply`);
      console.log('Navigation called');
    } catch (error) {
      console.error('Error logging internship view:', error);
      // Still navigate even if logging fails
      navigate(`/jobs/${internshipId}/apply`);
      console.log('Navigation called after error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Find Your Perfect 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Internship</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Gain hands-on experience with top companies and kickstart your career</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Active Internships', value: '150+', icon: GraduationCap },
            { label: 'Companies Hiring', value: '80+', icon: Briefcase },
            { label: 'Average Stipend', value: '₹18K', icon: Calendar },
            { label: 'Success Rate', value: '92%', icon: Users }
          ].map((stat, index) => {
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

        {/* Search and Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-8 hover:shadow-md transition-shadow duration-300">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 transition-colors duration-300 group-focus-within:text-blue-500" />
              <input
                type="text"
                placeholder="Search internships, companies, or skills"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
            <div className="flex flex-wrap gap-4">
              <select 
                className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 hover:shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
              >
                <option value="">Location</option>
                <option value="bangalore">Bangalore</option>
                <option value="mumbai">Mumbai</option>
                <option value="delhi">Delhi</option>
                <option value="hyderabad">Hyderabad</option>
                <option value="pune">Pune</option>
                <option value="chennai">Chennai</option>
              </select>
              
              <select 
                className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 hover:shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                value={filters.duration}
                onChange={(e) => setFilters({...filters, duration: e.target.value})}
              >
                <option value="">Duration</option>
                <option value="1-2">1-2 months</option>
                <option value="3-4">3-4 months</option>
                <option value="6+">6+ months</option>
              </select>
              
              <select 
                className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 hover:shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                value={filters.workMode}
                onChange={(e) => setFilters({...filters, workMode: e.target.value})}
              >
                <option value="">Work Mode</option>
                <option value="remote">Remote</option>
                <option value="on-site">On-site</option>
                <option value="hybrid">Hybrid</option>
              </select>
              
              <button className="group flex items-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95">
                <Filter className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                Filter
              </button>
            </div>
          </div>
        </div>

        {/* Internship Listings */}
        <div className="space-y-6">
          {internships.map((internship) => (
            <div key={internship.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 p-6 transform hover:scale-[1.02] hover:-translate-y-1 group">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <div className="flex items-start space-x-4 mb-4 lg:mb-0">
                  <img
                    src={internship.logo}
                    alt={internship.company}
                    className="w-16 h-16 rounded-lg object-cover transition-all duration-300 transform group-hover:scale-110 group-hover:shadow-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{internship.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 font-medium transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">{internship.company}</p>
                      </div>
                      <button className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 transform hover:scale-110 hover:rotate-12">
                        <Bookmark className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                      <div className="flex items-center transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">
                        <MapPin className="w-4 h-4 mr-1" />
                        {internship.location}
                      </div>
                      <div className="flex items-center transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">
                        <Clock className="w-4 h-4 mr-1" />
                        {internship.duration}
                      </div>
                      <div className="flex items-center transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">
                        <Calendar className="w-4 h-4 mr-1" />
                        {internship.startDate}
                      </div>
                      <div className="flex items-center transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">
                        <Users className="w-4 h-4 mr-1" />
                        {internship.applicants} applied
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(internship.type)} transition-all duration-300 hover:scale-105`}>
                        {internship.type} Internship
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getWorkModeColor(internship.workMode)} transition-all duration-300 hover:scale-105`}>
                        {internship.workMode}
                      </span>
                      {internship.techStack.map((tech, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:scale-105">
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <p className="text-lg font-semibold text-green-600 dark:text-green-400 transition-colors duration-300 group-hover:text-green-700 dark:group-hover:text-green-300">{internship.stipend}/month</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300 group-hover:text-gray-600 dark:group-hover:text-gray-300">Posted {internship.postedDate}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    to={`/jobs/${internship.id}`}
                    className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300 text-center transform hover:scale-105 hover:shadow-md active:scale-95"
                  >
                    View Details
                  </Link>
                  <button 
                    onClick={() => handleApplyClick(internship.id)}
                    className="group flex items-center justify-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
                  >
                    Apply Now
                    <ExternalLink className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300 transform hover:scale-105 hover:shadow-md active:scale-95">
            Load More Internships
          </button>
        </div>
      </div>
    </div>
  );
};

export default Internships;