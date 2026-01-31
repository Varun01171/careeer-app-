import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, Briefcase, Clock, ExternalLink, Bookmark, Users, BookmarkCheck, ChevronDown, Code, Database, Palette, Brain, Server, Smartphone, TrendingUp, BarChart3, Loader2 } from 'lucide-react';
import { useBookmarks } from '../contexts/BookmarkContext';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { dbHelpers } from '../lib/supabase';

const Jobs = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [filters, setFilters] = useState({
    location: '',
    experience: '',
    workMode: '',
    salary: '',
    company: ''
  });
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();

  const jobDomains = [
    { id: 'all', name: 'All Jobs', icon: Briefcase, count: 0, color: 'from-gray-500 to-gray-600' },
    { id: 'Technology', name: 'IT & Software', icon: Code, count: 0, color: 'from-blue-500 to-blue-600' },
    { id: 'Data Science', name: 'Data Science', icon: BarChart3, count: 0, color: 'from-purple-500 to-purple-600' },
    { id: 'Design', name: 'Design & UX', icon: Palette, count: 0, color: 'from-pink-500 to-pink-600' },
    { id: 'Marketing', name: 'Marketing', icon: TrendingUp, count: 0, color: 'from-green-500 to-green-600' },
    { id: 'Sales', name: 'Sales', icon: Users, count: 0, color: 'from-orange-500 to-orange-600' },
    { id: 'Finance', name: 'Finance', icon: Database, count: 0, color: 'from-indigo-500 to-indigo-600' },
    { id: 'Human Resources', name: 'Human Resources', icon: Users, count: 0, color: 'from-teal-500 to-teal-600' },
    { id: 'Operations', name: 'Operations', icon: Server, count: 0, color: 'from-red-500 to-red-600' },
    { id: 'Mobile Development', name: 'Mobile Development', icon: Smartphone, count: 0, color: 'from-cyan-500 to-cyan-600' },
    { id: 'AI & Machine Learning', name: 'AI & Machine Learning', icon: Brain, count: 0, color: 'from-violet-500 to-violet-600' }
  ];

  const popularCategories = [
    'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Data Scientist',
    'Product Manager', 'UI/UX Designer', 'DevOps Engineer', 'Mobile Developer',
    'Business Analyst', 'Digital Marketing', 'Content Writer', 'Sales Executive'
  ];

  const jobsInDemand = [
    'Fresher Jobs', 'Remote Jobs', 'Work from Home', 'Part-time Jobs',
    'Internships', 'Contract Jobs', 'Startup Jobs', 'MNC Jobs'
  ];

  const jobsByLocation = [
    'Jobs in Bangalore', 'Jobs in Mumbai', 'Jobs in Delhi', 'Jobs in Hyderabad',
    'Jobs in Pune', 'Jobs in Chennai', 'Jobs in Kolkata', 'Jobs in Ahmedabad'
  ];

  // Fetch jobs from database
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setIsLoading(true);
      setError('');

      console.log('Fetching jobs from database...');

      const { data: jobsData, error: jobsError } = await supabase
        .from('jobs')
        .select(`
          *,
          company:companies(*)
        `)
        .eq('status', 'Active')
        .order('created_at', { ascending: false });

      if (jobsError) {
        console.error('Error fetching jobs:', jobsError);
        throw jobsError;
      }

      console.log('Jobs fetched:', jobsData);

      // Transform the data to match the expected format
      const transformedJobs = jobsData?.map(job => ({
        id: job.id,
        title: job.title,
        company: job.company?.name || 'Unknown Company',
        logo: job.company?.logo_url || 'https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        location: job.location,
        workMode: job.work_mode,
        experience: job.experience_level,
        salary: job.salary_min && job.salary_max 
          ? `₹${(job.salary_min / 100000).toFixed(1)}-${(job.salary_max / 100000).toFixed(1)} LPA`
          : 'Not specified',
        techStack: job.skills_required || [],
        postedDate: formatDate(job.created_at),
        applicants: Math.floor(Math.random() * 100) + 1, // Random for demo
        type: job.job_type,
        domain: job.company?.industry || 'Technology',
        description: job.description,
        requirements: job.requirements?.split('\n') || [],
        benefits: job.benefits?.split('\n') || []
      })) || [];

      console.log('Transformed jobs:', transformedJobs);
      setJobs(transformedJobs);

      // Update domain counts
      updateDomainCounts(transformedJobs);

    } catch (error) {
      console.error('Error fetching jobs:', error);
      setError('Failed to load jobs. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  const updateDomainCounts = (jobsData) => {
    const domainCounts = {};
    jobsData.forEach(job => {
      const domain = job.domain || 'Technology';
      domainCounts[domain] = (domainCounts[domain] || 0) + 1;
    });

    // Update the jobDomains array with actual counts
    jobDomains.forEach(domain => {
      if (domain.id === 'all') {
        domain.count = jobsData.length;
      } else {
        domain.count = domainCounts[domain.id] || 0;
      }
    });
  };

  const getTypeColor = (type) => {
    return type === 'Internship' 
      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' 
      : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
  };

  const getWorkModeColor = (mode) => {
    switch(mode) {
      case 'Remote': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'Hybrid': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const handleBookmarkToggle = (job) => {
    if (isBookmarked(job.id)) {
      removeBookmark(job.id);
    } else {
      addBookmark({
        id: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        salary: job.salary,
        type: job.type,
        workMode: job.workMode,
        bookmarkedAt: new Date().toISOString()
      });
    }
  };

  const handleApplyClick = async (jobId: string) => {
    try {
      console.log('Apply button clicked for job ID:', jobId);
      console.log('Current user:', user);
      console.log('Navigating to:', `/jobs/${jobId}/apply`);
      
      // Log the job view/application intent
      await dbHelpers.logJobView(user?.id || null, jobId);
      console.log('Job view logged successfully');
      
      // Navigate to application page
      navigate(`/jobs/${jobId}/apply`);
      console.log('Navigation called');
    } catch (error) {
      console.error('Error logging job view:', error);
      // Still navigate even if logging fails
      navigate(`/jobs/${jobId}/apply`);
      console.log('Navigation called after error');
    }
  };

  const filteredJobs = jobs.filter(job => {
    const matchesDomain = selectedDomain === 'all' || job.domain === selectedDomain;
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.techStack.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLocation = !filters.location || job.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesExperience = !filters.experience || job.experience.includes(filters.experience);
    const matchesWorkMode = !filters.workMode || job.workMode.toLowerCase() === filters.workMode;
    
    return matchesDomain && matchesSearch && matchesLocation && matchesExperience && matchesWorkMode;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">Loading jobs...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <p className="text-red-600 mb-4">{error}</p>
              <button 
                onClick={fetchJobs}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Search */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Find Your Dream Job</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">Discover opportunities curated for freshers and early-career professionals</p>
          
          {/* Main Search Bar */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative group">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 transition-colors duration-300 group-focus-within:text-blue-500" />
                <input
                  type="text"
                  placeholder="Search by job title, company, skills, or keywords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-lg"
                />
              </div>
              <button
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="group flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
              >
                <Filter className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                Advanced Filters
                <ChevronDown className={`w-4 h-4 ml-2 transition-transform duration-300 ${showAdvancedFilters ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Advanced Filters */}
            {showAdvancedFilters && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 pt-4 mt-4 border-t border-gray-200 dark:border-gray-700">
                <select 
                  className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 hover:shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={filters.location}
                  onChange={(e) => setFilters({...filters, location: e.target.value})}
                >
                  <option value="">All Locations</option>
                  <option value="bangalore">Bangalore</option>
                  <option value="mumbai">Mumbai</option>
                  <option value="delhi">Delhi</option>
                  <option value="hyderabad">Hyderabad</option>
                  <option value="pune">Pune</option>
                  <option value="chennai">Chennai</option>
                </select>
                
                <select 
                  className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 hover:shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={filters.experience}
                  onChange={(e) => setFilters({...filters, experience: e.target.value})}
                >
                  <option value="">All Experience</option>
                  <option value="Fresher">Fresher</option>
                  <option value="0-1 years">0-1 years</option>
                  <option value="1-2 years">1-2 years</option>
                  <option value="2-3 years">2-3 years</option>
                </select>
                
                <select 
                  className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 hover:shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={filters.workMode}
                  onChange={(e) => setFilters({...filters, workMode: e.target.value})}
                >
                  <option value="">All Work Modes</option>
                  <option value="remote">Remote</option>
                  <option value="on-site">On-site</option>
                  <option value="hybrid">Hybrid</option>
                </select>

                <select 
                  className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 hover:shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={filters.salary}
                  onChange={(e) => setFilters({...filters, salary: e.target.value})}
                >
                  <option value="">All Salaries</option>
                  <option value="0-3">0-3 LPA</option>
                  <option value="3-6">3-6 LPA</option>
                  <option value="6-10">6-10 LPA</option>
                  <option value="10+">10+ LPA</option>
                </select>

                <input
                  type="text"
                  placeholder="Company name..."
                  value={filters.company}
                  onChange={(e) => setFilters({...filters, company: e.target.value})}
                  className="px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            )}
          </div>
        </div>

        {/* Job Domains */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Browse by Domain</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {jobDomains.map((domain) => {
              const Icon = domain.icon;
              return (
                <button
                  key={domain.id}
                  onClick={() => setSelectedDomain(domain.id)}
                  className={`group p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 hover:shadow-lg ${
                    selectedDomain === domain.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-md'
                      : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className={`w-12 h-12 bg-gradient-to-r ${domain.color} rounded-lg flex items-center justify-center mb-3 mx-auto transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className={`font-medium text-sm text-center transition-colors duration-300 ${
                    selectedDomain === domain.id 
                      ? 'text-blue-600 dark:text-blue-400' 
                      : 'text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400'
                  }`}>
                    {domain.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-1">
                    {domain.count} jobs
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Popular Categories</h3>
            <div className="space-y-2">
              {popularCategories.slice(0, 6).map((category, index) => (
                <button
                  key={index}
                  onClick={() => setSearchTerm(category)}
                  className="block w-full text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Jobs in Demand</h3>
            <div className="space-y-2">
              {jobsInDemand.map((job, index) => (
                <button
                  key={index}
                  onClick={() => setSearchTerm(job)}
                  className="block w-full text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  {job}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Jobs by Location</h3>
            <div className="space-y-2">
              {jobsByLocation.map((location, index) => (
                <button
                  key={index}
                  onClick={() => setFilters({...filters, location: location.split(' in ')[1]})}
                  className="block w-full text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300"
                >
                  {location}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-gray-600 dark:text-gray-400">
            Showing {filteredJobs.length} jobs
            {selectedDomain !== 'all' && (
              <span> in {jobDomains.find(d => d.id === selectedDomain)?.name}</span>
            )}
            {searchTerm && (
              <span> for "{searchTerm}"</span>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={fetchJobs}
              className="flex items-center px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Search className="w-4 h-4 mr-2" />
              Refresh
            </button>
            <select className="px-4 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
              <option>Sort by Relevance</option>
              <option>Sort by Date</option>
              <option>Sort by Salary</option>
              <option>Sort by Company</option>
            </select>
          </div>
        </div>

        {/* Job Listings */}
        {filteredJobs.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No jobs found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {searchTerm || selectedDomain !== 'all' || Object.values(filters).some(f => f) 
                ? 'Try adjusting your search criteria or filters'
                : 'No jobs are currently available'
              }
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedDomain('all');
                setFilters({
                  location: '',
                  experience: '',
                  workMode: '',
                  salary: '',
                  company: ''
                });
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <div key={job.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 p-6 transform hover:scale-[1.02] hover:-translate-y-1 group">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                  <div className="flex items-start space-x-4 mb-4 lg:mb-0">
                    <img
                      src={job.logo}
                      alt={job.company}
                      className="w-16 h-16 rounded-lg object-cover transition-all duration-300 transform group-hover:scale-110 group-hover:shadow-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{job.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400 font-medium transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">{job.company}</p>
                        </div>
                        <button 
                          onClick={() => handleBookmarkToggle(job)}
                          className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
                        >
                          {isBookmarked(job.id) ? (
                            <BookmarkCheck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                          ) : (
                            <Bookmark className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
                        <div className="flex items-center transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">
                          <MapPin className="w-4 h-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">
                          <Briefcase className="w-4 h-4 mr-1" />
                          {job.experience}
                        </div>
                        <div className="flex items-center transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">
                          <Clock className="w-4 h-4 mr-1" />
                          {job.postedDate}
                        </div>
                        <div className="flex items-center transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">
                          <Users className="w-4 h-4 mr-1" />
                          {job.applicants} applied
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(job.type)} transition-all duration-300 hover:scale-105`}>
                          {job.type}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getWorkModeColor(job.workMode)} transition-all duration-300 hover:scale-105`}>
                          {job.workMode}
                        </span>
                        {job.techStack.slice(0, 3).map((tech, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:scale-105">
                            {tech}
                          </span>
                        ))}
                        {job.techStack.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs">
                            +{job.techStack.length - 3} more
                          </span>
                        )}
                      </div>
                      
                      <p className="text-lg font-semibold text-green-600 dark:text-green-400 transition-colors duration-300 group-hover:text-green-700 dark:group-hover:text-green-300">{job.salary}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      to={`/jobs/${job.id}`}
                      className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300 text-center transform hover:scale-105 hover:shadow-md active:scale-95"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => handleApplyClick(job.id)}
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
        )}

        {/* Load More */}
        {filteredJobs.length > 0 && (
          <div className="text-center mt-12">
            <button 
              onClick={fetchJobs}
              className="px-8 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300 transform hover:scale-105 hover:shadow-md active:scale-95"
            >
              Refresh Jobs ({filteredJobs.length} of {jobs.length})
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;