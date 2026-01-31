import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase Configuration Error:', {
    url: supabaseUrl ? 'Present' : 'Missing',
    key: supabaseAnonKey ? 'Present' : 'Missing',
    envUrl: import.meta.env.VITE_SUPABASE_URL,
    envKey: import.meta.env.VITE_SUPABASE_ANON_KEY ? 'Present (hidden)' : 'Missing'
  });
  throw new Error(`Missing Supabase environment variables. Please check your .env file:
    - VITE_SUPABASE_URL: ${supabaseUrl ? 'Present' : 'Missing'}
    - VITE_SUPABASE_ANON_KEY: ${supabaseAnonKey ? 'Present' : 'Missing'}
    
    Go to your Supabase dashboard > Settings > API to get these values.`);
}

// Validate URL format
try {
  new URL(supabaseUrl);
} catch (error) {
  throw new Error(`Invalid Supabase URL format: ${supabaseUrl}. Please check your VITE_SUPABASE_URL in .env file.`);
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Profile {
  id: string;
  name: string;
  email: string;
  avatar_url?: string;
  bio?: string;
  location?: string;
  experience_level: string;
  education?: string;
  phone?: string;
  linkedin_url?: string;
  github_url?: string;
  portfolio_url?: string;
  resume_url?: string;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
  user_skills?: UserSkill[];
}

export interface UserSkill {
  id: string;
  user_id: string;
  skill_name: string;
  proficiency_level: string;
  created_at: string;
}

export interface UserPreferences {
  id: string;
  user_id: string;
  job_alerts: boolean;
  newsletter: boolean;
  community_updates: boolean;
  email_frequency: string;
  preferred_job_types: string[];
  preferred_locations: string[];
  salary_range_min: number;
  salary_range_max: number;
  created_at: string;
  updated_at: string;
}

export interface Company {
  id: string;
  name: string;
  description?: string;
  website?: string;
  logo_url?: string;
  industry?: string;
  size?: string;
  founded_year?: number;
  location?: string;
  created_at: string;
}

export interface Job {
  id: string;
  company_id: string;
  title: string;
  description: string;
  requirements?: string;
  responsibilities?: string;
  benefits?: string;
  job_type: string;
  work_mode: string;
  experience_level: string;
  location: string;
  salary_min: number;
  salary_max: number;
  currency: string;
  skills_required: string[];
  application_deadline?: string;
  status: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
  company?: Company;
}

export interface JobApplication {
  id: string;
  user_id: string;
  job_id: string;
  status: string;
  applied_at: string;
  cover_letter?: string;
  resume_url?: string;
  notes?: string;
  interview_date?: string;
  feedback?: string;
  created_at: string;
  updated_at: string;
  job?: Job;
}

export interface SavedJob {
  id: string;
  user_id: string;
  job_id: string;
  saved_at: string;
  job?: Job;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  category: string;
  level: string;
  duration_hours: number;
  price: number;
  thumbnail_url?: string;
  content_url?: string;
  skills_covered: string[];
  status: string;
  created_by?: string;
  created_at: string;
}

export interface CourseEnrollment {
  id: string;
  user_id: string;
  course_id: string;
  enrolled_at: string;
  completed_at?: string;
  progress_percentage: number;
  last_accessed: string;
  course?: Course;
}

export interface DSAProblem {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  category: string;
  tags: string[];
  solution_url?: string;
  acceptance_rate: number;
  created_at: string;
}

export interface DSASubmission {
  id: string;
  user_id: string;
  problem_id: string;
  status: string;
  submitted_at: string;
  time_taken_minutes: number;
  problem?: DSAProblem;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  estimated_duration?: string;
  skills: string[];
  roadmap_data: any;
  created_at: string;
}

export interface UserLearningProgress {
  id: string;
  user_id: string;
  learning_path_id: string;
  started_at: string;
  completed_at?: string;
  progress_percentage: number;
  current_step: number;
  learning_path?: LearningPath;
}

export interface CommunityPost {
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
  profile?: Profile & { is_admin?: boolean };
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_type: string;
  achievement_data: any;
  earned_at: string;
}

// Helper functions for database operations
export const dbHelpers = {
  // Profile operations
  async getProfile(userId: string): Promise<Profile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateProfile(userId: string, updates: Partial<Profile>): Promise<Profile> {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Job operations
  async getJobs(filters?: {
    job_type?: string;
    work_mode?: string;
    location?: string;
    experience_level?: string;
  }): Promise<Job[]> {
    let query = supabase
      .from('jobs')
      .select(`
        *,
        company:companies(*)
      `)
      .eq('status', 'Active')
      .order('created_at', { ascending: false });

    if (filters) {
      if (filters.job_type) query = query.eq('job_type', filters.job_type);
      if (filters.work_mode) query = query.eq('work_mode', filters.work_mode);
      if (filters.location) query = query.ilike('location', `%${filters.location}%`);
      if (filters.experience_level) query = query.eq('experience_level', filters.experience_level);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  async getJob(jobId: string): Promise<Job | null> {
    const { data, error } = await supabase
      .from('jobs')
      .select(`
        *,
        company:companies(*)
      `)
      .eq('id', jobId)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Application operations
  async applyToJob(userId: string, jobId: string, applicationData: {
    cover_letter?: string;
    resume_url?: string;
    notes?: string;
  }): Promise<JobApplication> {
    const { data, error } = await supabase
      .from('job_applications')
      .insert({
        user_id: userId,
        job_id: jobId,
        ...applicationData
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserApplications(userId: string): Promise<JobApplication[]> {
    const { data, error } = await supabase
      .from('job_applications')
      .select(`
        *,
        job:jobs(
          *,
          company:companies(*)
        )
      `)
      .eq('user_id', userId)
      .order('applied_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  // Saved jobs operations
  async saveJob(userId: string, jobId: string): Promise<SavedJob> {
    const { data, error } = await supabase
      .from('saved_jobs')
      .insert({
        user_id: userId,
        job_id: jobId
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async unsaveJob(userId: string, jobId: string): Promise<void> {
    const { error } = await supabase
      .from('saved_jobs')
      .delete()
      .eq('user_id', userId)
      .eq('job_id', jobId);
    
    if (error) throw error;
  },

  async getUserSavedJobs(userId: string): Promise<SavedJob[]> {
    const { data, error } = await supabase
      .from('saved_jobs')
      .select(`
        *,
        job:jobs(
          *,
          company:companies(*)
        )
      `)
      .eq('user_id', userId)
      .order('saved_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  // Learning operations
  async getDSAProblems(filters?: {
    difficulty?: string;
    category?: string;
  }): Promise<DSAProblem[]> {
    let query = supabase
      .from('dsa_problems')
      .select('*')
      .order('created_at', { ascending: false });

    if (filters) {
      if (filters.difficulty) query = query.eq('difficulty', filters.difficulty);
      if (filters.category) query = query.eq('category', filters.category);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  async submitDSAProblem(userId: string, problemId: string, submissionData: {
    status: string;
    time_taken_minutes?: number;
  }): Promise<DSASubmission> {
    const { data, error } = await supabase
      .from('dsa_submissions')
      .upsert({
        user_id: userId,
        problem_id: problemId,
        ...submissionData
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserDSAProgress(userId: string): Promise<{
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
  }> {
    const { data, error } = await supabase
      .from('dsa_submissions')
      .select(`
        status,
        problem:dsa_problems(difficulty)
      `)
      .eq('user_id', userId)
      .eq('status', 'Solved');
    
    if (error) throw error;
    
    const totalSolved = data?.length || 0;
    const easySolved = data?.filter(s => s.problem?.difficulty === 'Easy').length || 0;
    const mediumSolved = data?.filter(s => s.problem?.difficulty === 'Medium').length || 0;
    const hardSolved = data?.filter(s => s.problem?.difficulty === 'Hard').length || 0;
    
    return { totalSolved, easySolved, mediumSolved, hardSolved };
  },

  // Course operations
  async getCourses(filters?: {
    category?: string;
    level?: string;
  }): Promise<Course[]> {
    let query = supabase
      .from('courses')
      .select('*')
      .eq('status', 'Published')
      .order('created_at', { ascending: false });

    if (filters) {
      if (filters.category) query = query.eq('category', filters.category);
      if (filters.level) query = query.eq('level', filters.level);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  async enrollInCourse(userId: string, courseId: string): Promise<CourseEnrollment> {
    const { data, error } = await supabase
      .from('course_enrollments')
      .insert({
        user_id: userId,
        course_id: courseId
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async getUserCourseEnrollments(userId: string): Promise<CourseEnrollment[]> {
    const { data, error } = await supabase
      .from('course_enrollments')
      .select(`
        *,
        course:courses(*)
      `)
      .eq('user_id', userId)
      .order('enrolled_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  // Community operations
  async getCommunityPosts(filters?: {
    category?: string;
  }): Promise<CommunityPost[]> {
    let query = supabase
      .from('community_posts')
      .select(`
        *,
        profile:profiles(
          id,
          name, 
          avatar_url,
          is_admin,
          user_skills(skill_name, proficiency_level)
        )
      `)
      .eq('is_archived', false)
      .order('created_at', { ascending: false });

    if (filters?.category) {
      query = query.eq('category', filters.category);
    }

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  async createCommunityPost(userId: string, postData: {
    title: string;
    content: string;
    category: string;
    tags?: string[];
  }): Promise<CommunityPost> {
    const { data, error } = await supabase
      .from('community_posts')
      .insert({
        user_id: userId,
        title: postData.title,
        content: postData.content,
        category: postData.category,
        tags: postData.tags || [],
      })
      .select(`
        *,
        profile:profiles(
          id,
          name, 
          avatar_url,
          is_admin,
          user_skills(skill_name, proficiency_level)
        )
      `)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Analytics operations (admin only)
  async getPlatformAnalytics(startDate?: string, endDate?: string): Promise<any[]> {
    let query = supabase
      .from('platform_analytics')
      .select('*')
      .order('metric_date', { ascending: false });

    if (startDate) query = query.gte('metric_date', startDate);
    if (endDate) query = query.lte('metric_date', endDate);

    const { data, error } = await query;
    if (error) throw error;
    return data || [];
  },

  // User activity tracking
  async logUserActivity(userId: string | null, activityType: string, activityData?: any): Promise<void> {
    const { error } = await supabase
      .from('user_activity_logs')
      .insert({
        user_id: userId,
        activity_type: activityType,
        activity_data: activityData || {}
      });
    
    if (error) console.error('Failed to log user activity:', error);
  },

  // Job view tracking
  async logJobView(userId: string | null, jobId: string, additionalData?: any): Promise<void> {
    try {
      const { error } = await supabase
        .from('job_views')
        .insert({
          user_id: userId,
          job_id: jobId,
          ip_address: null, // Could be populated from request if needed
          user_agent: navigator.userAgent || null
        });
      
      if (error) {
        console.error('Failed to log job view:', error);
      }
    } catch (error) {
      console.error('Error logging job view:', error);
    }
  }
};