import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Briefcase, Clock, Users, ExternalLink, Bookmark, Share2, Building, Calendar, Loader2 } from 'lucide-react';
import { supabase, dbHelpers } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchJobDetails();
    }
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      setIsLoading(true);
      setError('');

      const { data: jobData, error: jobError } = await supabase
        .from('jobs')
        .select(`
          *,
          company:companies(*)
        `)
        .eq('id', id)
        .single();

      if (jobError) {
        console.error('Error fetching job details:', jobError);
        throw jobError;
      }

      if (!jobData) {
        setError('Job not found');
        return;
      }

      // Transform the data
      const transformedJob = {
        id: jobData.id,
        title: jobData.title,
        company: jobData.company?.name || 'Unknown Company',
        logo: jobData.company?.logo_url || 'https://images.pexels.com/photos/3183183/pexels-photo-3183183.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
        location: jobData.location,
        workMode: jobData.work_mode,
        experience: jobData.experience_level,
        salary: jobData.salary_min && jobData.salary_max 
          ? `₹${(jobData.salary_min / 100000).toFixed(1)}-${(jobData.salary_max / 100000).toFixed(1)} LPA`
          : 'Not specified',
        techStack: jobData.skills_required || [],
        postedDate: formatDate(jobData.created_at),
        applicants: Math.floor(Math.random() * 100) + 1,
        type: jobData.job_type,
        description: jobData.description,
        requirements: jobData.requirements ? jobData.requirements.split('\n').filter(req => req.trim()) : [],
        responsibilities: jobData.responsibilities ? jobData.responsibilities.split('\n').filter(resp => resp.trim()) : [],
        benefits: jobData.benefits ? jobData.benefits.split('\n').filter(benefit => benefit.trim()) : [],
        companyInfo: {
          name: jobData.company?.name || 'Unknown Company',
          size: jobData.company?.size || 'Not specified',
          industry: jobData.company?.industry || 'Technology',
          founded: jobData.company?.founded_year || 'Not specified',
          description: jobData.company?.description || 'No description available',
          website: jobData.company?.website || '#'
        }
      };

      setJob(transformedJob);
    } catch (error) {
      console.error('Error fetching job details:', error);
      setError('Failed to load job details. Please try again.');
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

  const getTypeColor = (type) => {
    return type === 'Internship' 
      ? 'bg-blue-100 text-blue-800' 
      : 'bg-green-100 text-green-800';
  };

  const getWorkModeColor = (mode) => {
    switch(mode) {
      case 'Remote': return 'bg-purple-100 text-purple-800';
      case 'Hybrid': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleApplyClick = async () => {
    try {
      console.log('Apply button clicked for job ID:', id);
      console.log('Current user:', user);
      console.log('Navigating to:', `/jobs/${id}/apply`);
      
      // Log the job view/application intent
      await dbHelpers.logJobView(user?.id || null, id);
      console.log('Job view logged successfully');
      
      // Navigate to application page
      navigate(`/jobs/${id}/apply`);
      console.log('Navigation called');
    } catch (error) {
      console.error('Error logging job view:', error);
      // Still navigate even if logging fails
      navigate(`/jobs/${id}/apply`);
      console.log('Navigation called after error');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
              <p className="text-gray-600">Loading job details...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/jobs"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Jobs
          </Link>
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-900 mb-2">Job not found</h3>
            <p className="text-gray-600 mb-6">{error || 'The job you are looking for does not exist.'}</p>
            <Link
              to="/jobs"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse All Jobs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/jobs"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Jobs
        </Link>

        {/* Job Header */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start space-x-4 mb-6 lg:mb-0">
              <img
                src={job.logo}
                alt={job.company}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
                <p className="text-xl text-gray-600 font-medium mb-4">{job.company}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {job.location}
                  </div>
                  <div className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    {job.experience}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {job.postedDate}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {job.applicants} applied
                  </div>
                </div>
                
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(job.type)}`}>
                    {job.type}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getWorkModeColor(job.workMode)}`}>
                    {job.workMode}
                  </span>
                  {job.techStack.map((tech, index) => (
                    <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <p className="text-2xl font-bold text-green-600">{job.salary}</p>
              </div>
            </div>
            
            <div className="flex flex-col space-y-3">
              <button 
                onClick={handleApplyClick}
                className="flex items-center justify-center px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Apply Now
                <ExternalLink className="w-4 h-4 ml-2" />
              </button>
              <div className="flex space-x-3">
                <button className="flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Bookmark className="w-4 h-4 mr-2" />
                  Save
                </button>
                <button className="flex items-center justify-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Job Description */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Description</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{job.description}</p>
              </div>
            </div>

            {/* Responsibilities */}
            {job.responsibilities.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Responsibilities</h2>
                <ul className="space-y-3">
                  {job.responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Requirements */}
            {job.requirements.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Requirements</h2>
                <ul className="space-y-3">
                  {job.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Benefits */}
            {job.benefits.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Benefits & Perks</h2>
                <ul className="space-y-3">
                  {job.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Company Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">About the Company</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Building className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-gray-900">{job.companyInfo.name}</p>
                    <p className="text-sm text-gray-600">{job.companyInfo.industry}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">{job.companyInfo.size}</span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">Founded in {job.companyInfo.founded}</span>
                </div>
                
                <p className="text-gray-700 text-sm leading-relaxed">{job.companyInfo.description}</p>
                
                {job.companyInfo.website !== '#' && (
                  <a
                    href={job.companyInfo.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm"
                  >
                    Visit Website
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                )}
              </div>
            </div>

            {/* Quick Apply */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-2">Quick Apply</h3>
              <p className="text-blue-100 mb-4">Don't miss out on this opportunity!</p>
              <button 
                onClick={handleApplyClick}
                className="w-full bg-white text-blue-600 font-medium py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Apply Now
              </button>
            </div>

            {/* Similar Jobs */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Similar Jobs</h3>
              <div className="space-y-4">
                {[
                  { title: 'React Developer Intern', company: 'StartupABC', salary: '₹18-25k' },
                  { title: 'Frontend Engineer', company: 'WebCorp', salary: '₹4-6 LPA' },
                  { title: 'UI Developer', company: 'DesignTech', salary: '₹3-5 LPA' }
                ].map((similarJob, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors cursor-pointer">
                    <h4 className="font-medium text-gray-900">{similarJob.title}</h4>
                    <p className="text-sm text-gray-600">{similarJob.company}</p>
                    <p className="text-sm font-medium text-green-600">{similarJob.salary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;