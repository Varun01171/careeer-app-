import React, { useState, useEffect } from 'react';
import { MessageCircle, Users, ExternalLink, Star, Calendar, TrendingUp, Plus, Send, Loader2, AlertCircle, Pin, Hash, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { dbHelpers } from '../lib/supabase';

interface CommunityPostWithProfile {
  id: string;
  user_id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  upvotes: number;
  downvotes: number;
  is_pinned: boolean;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
  profile?: {
    id: string;
    name: string;
    avatar_url?: string;
    is_admin: boolean;
    user_skills?: Array<{
      skill_name: string;
      proficiency_level: string;
    }>;
  };
}

const Community = () => {
  const { user } = useAuth();
  const [allPosts, setAllPosts] = useState<CommunityPostWithProfile[]>([]);
  const [pinnedPosts, setPinnedPosts] = useState<CommunityPostWithProfile[]>([]);
  const [userPosts, setUserPosts] = useState<CommunityPostWithProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('General');
  const [newPostTags, setNewPostTags] = useState('');
  const [isPosting, setIsPosting] = useState(false);

  const categories = [
    'General',
    'Job Search',
    'Interview Tips',
    'Career Advice',
    'Technical',
    'Success Stories'
  ];

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError('');
      const posts = await dbHelpers.getCommunityPosts();
      setAllPosts(posts);
      
      // Separate pinned admin posts from regular user posts
      const pinned = posts.filter(post => 
        post.is_pinned && post.profile?.is_admin
      );
      const regular = posts.filter(post => 
        !(post.is_pinned && post.profile?.is_admin)
      );
      
      setPinnedPosts(pinned);
      setUserPosts(regular);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to load community posts. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      setError('You must be logged in to create a post.');
      return;
    }

    if (!newPostTitle.trim() || !newPostContent.trim()) {
      setError('Title and content are required.');
      return;
    }

    setIsPosting(true);
    setError('');

    try {
      const tagsArray = newPostTags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);

      const newPost = await dbHelpers.createCommunityPost(user.id, {
        title: newPostTitle,
        content: newPostContent,
        category: newPostCategory,
        tags: tagsArray
      });

      // Add the new post to the user posts (it won't be pinned)
      setUserPosts(prev => [newPost, ...prev]);
      
      // Clear form
      setNewPostTitle('');
      setNewPostContent('');
      setNewPostCategory('General');
      setNewPostTags('');
    } catch (err) {
      console.error('Error creating post:', err);
      setError('Failed to create post. Please try again.');
    } finally {
      setIsPosting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  const getProficiencyColor = (level: string) => {
    switch(level.toLowerCase()) {
      case 'expert': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  const renderPost = (post: CommunityPostWithProfile, isPinned = false) => (
    <div key={post.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-6 transform hover:scale-[1.01] group">
      {/* Post Header */}
      <div className="flex items-start space-x-4 mb-4">
        <img
          src={post.profile?.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${post.profile?.name}`}
          alt={post.profile?.name}
          className="w-12 h-12 rounded-full object-cover transition-all duration-300 transform group-hover:scale-110 group-hover:ring-4 group-hover:ring-blue-100 dark:group-hover:ring-blue-900"
        />
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <h4 className="font-semibold text-gray-900 dark:text-white transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
              {post.profile?.name}
            </h4>
            {isPinned && (
              <div className="flex items-center space-x-1">
                <Pin className="w-4 h-4 text-orange-500" />
                <span className="text-xs font-medium text-orange-600 bg-orange-100 dark:bg-orange-900 dark:text-orange-200 px-2 py-1 rounded-full">
                  Pinned by Admin
                </span>
              </div>
            )}
            {post.profile?.is_admin && !isPinned && (
              <span className="text-xs font-medium text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-200 px-2 py-1 rounded-full">
                Admin
              </span>
            )}
          </div>
          
          {/* User Skills */}
          {post.profile?.user_skills && post.profile.user_skills.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {post.profile.user_skills.slice(0, 4).map((skill, index) => (
                <span
                  key={index}
                  className={`px-2 py-1 rounded-full text-xs font-medium transition-all duration-300 hover:scale-105 ${getProficiencyColor(skill.proficiency_level)}`}
                >
                  {skill.skill_name}
                </span>
              ))}
              {post.profile.user_skills.length > 4 && (
                <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-xs">
                  +{post.profile.user_skills.length - 4} more
                </span>
              )}
            </div>
          )}
          
          <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300 group-hover:text-gray-600 dark:group-hover:text-gray-300">
            {formatDate(post.created_at)}
          </p>
        </div>
      </div>

      {/* Post Content */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
          {post.title}
        </h3>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap transition-colors duration-300 group-hover:text-gray-800 dark:group-hover:text-gray-200">
          {post.content}
        </p>
      </div>

      {/* Post Meta */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105">
            {post.category}
          </span>
          {post.tags.length > 0 && (
            <div className="flex items-center space-x-1">
              <Hash className="w-4 h-4 text-gray-400" />
              <div className="flex flex-wrap gap-1">
                {post.tags.slice(0, 3).map((tag, index) => (
                  <span key={index} className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
                    {tag}
                  </span>
                ))}
                {post.tags.length > 3 && (
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    +{post.tags.length - 3}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
          <button className="flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
            <Star className="w-4 h-4" />
            <span>{post.upvotes}</span>
          </button>
          <button className="flex items-center space-x-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
            <MessageCircle className="w-4 h-4" />
            <span>Reply</span>
          </button>
        </div>
      </div>
    </div>
  );
  const socialLinks = [
    {
      name: 'WhatsApp Group',
      description: 'Join our active WhatsApp community for daily updates, job alerts, and peer support',
      members: '2,500+',
      icon: MessageCircle,
      color: 'from-green-500 to-green-600',
      link: '#'
    },
    {
      name: 'LinkedIn Community',
      description: 'Professional networking, career advice, and industry insights from experts',
      members: '5,000+',
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      link: '#'
    },
    {
      name: 'Telegram Channel',
      description: 'Real-time job postings, coding challenges, and tech news updates',
      members: '3,200+',
      icon: MessageCircle,
      color: 'from-purple-500 to-purple-600',
      link: '#'
    },
    {
      name: 'Discord Server',
      description: 'Live discussions, study groups, mock interviews, and collaborative learning',
      members: '1,800+',
      icon: Users,
      color: 'from-indigo-500 to-indigo-600',
      link: '#'
    }
  ];

  const successStories = [
    {
      name: 'Ankit Verma',
      role: 'Software Engineer at Amazon',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      story: 'Placemint community helped me prepare for Amazon interviews. The mock interview sessions and DSA practice were game-changers!',
      salary: '₹42 LPA',
      timeline: '3 months'
    },
    {
      name: 'Priya Singh',
      role: 'Data Scientist at Google',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      story: 'From a non-CS background to Google DS role. The roadmaps and mentorship program were incredibly valuable.',
      salary: '₹38 LPA',
      timeline: '6 months'
    },
    {
      name: 'Rahul Kumar',
      role: 'Frontend Developer at Microsoft',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      story: 'The community support and daily challenges kept me motivated throughout my job search journey.',
      salary: '₹28 LPA',
      timeline: '4 months'
    },
    {
      name: 'Sneha Patel',
      role: 'Product Manager at Flipkart',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      story: 'Transitioned from marketing to product management with help from Placemint mentors and resources.',
      salary: '₹32 LPA',
      timeline: '5 months'
    },
    {
      name: 'Arjun Sharma',
      role: 'DevOps Engineer at Netflix',
      image: 'https://images.pexels.com/photos/2182975/pexels-photo-2182975.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      story: 'Started as a fresher, now working at Netflix. The learning resources and community guidance were exceptional.',
      salary: '₹45 LPA',
      timeline: '8 months'
    },
    {
      name: 'Kavya Reddy',
      role: 'ML Engineer at Uber',
      image: 'https://images.pexels.com/photos/3785081/pexels-photo-3785081.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      story: 'The ML roadmap and project guidance helped me build a strong portfolio that landed me this role.',
      salary: '₹36 LPA',
      timeline: '7 months'
    }
  ];

  const communityStats = [
    { label: 'Active Members', value: '12,000+', icon: Users },
    { label: 'Success Stories', value: '2,500+', icon: Star },
    { label: 'Monthly Events', value: '15+', icon: Calendar },
    { label: 'Job Placements', value: '500+', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Join Our Thriving 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Community</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Connect with fellow job seekers, industry professionals, and mentors. 
            Get support, share experiences, and accelerate your career growth together.
          </p>
        </div>

        {/* Create Post Section - Only for authenticated users */}
        {user && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-8 hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center space-x-4 mb-6">
              <img
                src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`}
                alt={user.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Share your thoughts</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">What's on your mind, {user.name}?</p>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center">
                <AlertCircle className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" />
                <span className="text-red-700 dark:text-red-400 text-sm">{error}</span>
              </div>
            )}

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <input
                  type="text"
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  placeholder="Post title..."
                  className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  disabled={isPosting}
                />
              </div>
              
              <div>
                <textarea
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="Share your thoughts, experiences, or ask questions..."
                  rows={4}
                  className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none"
                  disabled={isPosting}
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <select
                    value={newPostCategory}
                    onChange={(e) => setNewPostCategory(e.target.value)}
                    className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    disabled={isPosting}
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                
                <div className="flex-1">
                  <input
                    type="text"
                    value={newPostTags}
                    onChange={(e) => setNewPostTags(e.target.value)}
                    placeholder="Tags (comma-separated)"
                    className="w-full p-3 border border-gray-200 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    disabled={isPosting}
                  />
                </div>
              </div>
              
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isPosting || !newPostTitle.trim() || !newPostContent.trim()}
                  className="group flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
                >
                  {isPosting ? (
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  ) : (
                    <Send className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                  {isPosting ? 'Posting...' : 'Post'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">Loading community posts...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={fetchPosts}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Community Posts */}
        {!loading && !error && (
          <div className="space-y-8">
            {/* Pinned Posts Section */}
            {pinnedPosts.length > 0 && (
              <div>
                <div className="flex items-center space-x-2 mb-6">
                  <Pin className="w-6 h-6 text-orange-500" />
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Pinned Posts</h2>
                </div>
                <div className="space-y-6">
                  {pinnedPosts.map(post => renderPost(post, true))}
                </div>
              </div>
            )}

            {/* Recent Posts Section */}
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <MessageCircle className="w-6 h-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Recent Posts</h2>
              </div>
              
              {userPosts.length > 0 ? (
                <div className="space-y-6">
                  {userPosts.map(post => renderPost(post, false))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <MessageCircle className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No posts yet</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Be the first to share your thoughts with the community!
                  </p>
                  {!user && (
                    <Link
                      to="/signin"
                      className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Sign In to Post
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {communityStats.map((stat, index) => {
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

        {/* Social Links */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-8">Connect With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 p-6 transform hover:scale-105 hover:-translate-y-1 group">
                  <div className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${social.color} rounded-lg flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{social.name}</h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-3 transition-colors duration-300 group-hover:text-gray-700 dark:group-hover:text-gray-300">{social.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300 group-hover:text-gray-600 dark:group-hover:text-gray-300">{social.members} members</span>
                        <a
                          href={social.link}
                          className={`group/btn inline-flex items-center px-4 py-2 bg-gradient-to-r ${social.color} text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95`}
                        >
                          Join Now
                          <ExternalLink className="ml-2 w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Success Stories</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Celebrating the achievements of our community members who landed their dream jobs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 p-6 transform hover:scale-105 hover:-translate-y-1 group">
                <div className="flex items-center space-x-4 mb-4">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-16 h-16 rounded-full object-cover transition-all duration-300 transform group-hover:scale-110 group-hover:ring-4 group-hover:ring-blue-100 dark:group-hover:ring-blue-900"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white transition-colors duration-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{story.name}</h3>
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium transition-colors duration-300 group-hover:text-blue-700 dark:group-hover:text-blue-300">{story.role}</p>
                  </div>
                </div>
                
                <p className="text-gray-700 dark:text-gray-300 mb-4 italic transition-colors duration-300 group-hover:text-gray-800 dark:group-hover:text-gray-200">"{story.story}"</p>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <span className="text-green-600 dark:text-green-400 font-semibold transition-colors duration-300 group-hover:text-green-700 dark:group-hover:text-green-300">{story.salary}</span>
                    <span className="text-gray-500 dark:text-gray-400 transition-colors duration-300 group-hover:text-gray-600 dark:group-hover:text-gray-300">{story.timeline}</span>
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current transition-all duration-300 transform group-hover:scale-110" style={{ transitionDelay: `${i * 50}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-center text-white hover:shadow-xl transition-shadow duration-300">
          <Users className="w-16 h-16 mx-auto mb-4 opacity-80 transition-all duration-300 hover:scale-110 hover:rotate-3" />
          <h2 className="text-3xl font-bold mb-4">Ready to Join Our Community?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Be part of a supportive network that helps you achieve your career goals. 
            Connect, learn, and grow together with like-minded professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="group inline-flex items-center px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              Join WhatsApp Group
              <ExternalLink className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              href="#"
              className="group inline-flex items-center px-8 py-3 border border-white text-white font-medium rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              Connect on LinkedIn
              <ExternalLink className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;