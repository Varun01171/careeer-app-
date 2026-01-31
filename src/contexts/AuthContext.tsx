import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: 'google' | 'linkedin' | 'email';
  joinedDate: string;
  isAdmin: boolean;
  profile: {
    bio?: string;
    location?: string;
    skills?: string[];
    experience?: string;
    education?: string;
    resume?: string;
  };
  preferences: {
    jobAlerts: boolean;
    newsletter: boolean;
    communityUpdates: boolean;
  };
  stats: {
    jobsApplied: number;
    savedJobs: number;
    dsaProblems: number;
    coursesCompleted: number;
  };
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signInWithLinkedIn: () => Promise<void>;
  signOut: () => void;
  updateProfile: (updates: Partial<User['profile']>) => void;
  updatePreferences: (updates: Partial<User['preferences']>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        try {
          await fetchUserProfile(session.user.id, session.user.email || '', session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'User');
        } catch (err) {
          console.error('Initial user profile fetch failed:', err);
          setUser(null);
        }
      }
      setIsLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        try {
          await fetchUserProfile(session.user.id, session.user.email || '', session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'User');
        } catch (err) {
          console.error('Auth state change user profile fetch failed:', err);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserProfile = async (userId: string, email: string, name: string) => {
    try {
      let { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error && error.code === 'PGRST116') {
        // Profile doesn't exist, create it
        console.log('Creating new profile for:', email);
        const { data: newProfile, error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: userId,
            name: name,
            email: email,
          })
          .select()
          .single();

        if (insertError) {
          console.error('Error creating profile:', insertError);
          throw insertError;
        }
        profile = newProfile;
      } else if (error) {
        console.error('Error fetching existing profile:', error);
        throw error;
      }

      if (profile) {
        console.log('Profile loaded:', { email: profile.email, isAdmin: profile.is_admin });
        const userData: User = {
          id: profile.id,
          name: profile.name,
          email: profile.email,
          avatar: profile.avatar_url,
          provider: 'email', // This might need to be dynamic based on actual provider
          joinedDate: profile.created_at,
          isAdmin: profile.is_admin || false,
          profile: {
            bio: profile.bio,
            location: profile.location,
            skills: [],
            experience: profile.experience_level,
            education: profile.education,
            resume: profile.resume_url,
          },
          preferences: {
            jobAlerts: true,
            newsletter: true,
            communityUpdates: true,
          },
          stats: {
            jobsApplied: 0,
            savedJobs: 0,
            dsaProblems: 0,
            coursesCompleted: 0,
          },
        };
        setUser(userData);
      } else {
        // If profile is null but no error, something unexpected happened
        console.warn('fetchUserProfile: Profile data is null but no error occurred.');
        setUser(null);
      }
    } catch (error: any) {
      console.error('Final error in fetchUserProfile:', error);
      setUser(null);
      throw error; // IMPORTANT: Re-throw the error so signIn can catch it
    }
  };

  const signIn = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      console.log('Attempting sign in for:', email);
      
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        await fetchUserProfile(data.user.id, data.user.email || '', data.user.user_metadata?.name || data.user.email?.split('@')[0] || 'User');
      } else {
        throw new Error('Sign in failed: No user data returned.');
      }
    } catch (error: any) {
      console.error('Sign in process error:', error);
      
      // Provide more specific error messages
      if (error.message === 'Failed to fetch') {
        throw new Error('Unable to connect to authentication service. Please check your internet connection and try again. If the problem persists, the service may be temporarily unavailable.');
      } else if (error.message?.includes('Invalid login credentials')) {
        throw new Error('Invalid email or password. Please check your credentials and try again.');
      } else if (error.message?.includes('Email not confirmed')) {
        throw new Error('Please check your email and click the confirmation link before signing in.');
      }
      
      setUser(null);
      throw new Error(error.message || 'Sign in failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        await fetchUserProfile(data.user.id, email, name);
      } else {
        throw new Error('Sign up failed: No user data returned.');
      }
    } catch (error: any) {
      console.error('Sign up process error:', error);
      setUser(null);
      throw new Error(error.message || 'Registration failed.');
    } finally {
      setIsLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) throw error;
    } catch (error: any) {
      console.error('Google sign-in error:', error);
      setIsLoading(false);
      throw new Error(error.message || 'Google sign-in failed');
    }
  };

  const signInWithLinkedIn = async () => {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'linkedin_oidc',
        options: {
          redirectTo: `${window.location.origin}/dashboard`,
        },
      });

      if (error) throw error;
    } catch (error: any) {
      console.error('LinkedIn sign-in error:', error);
      setIsLoading(false);
      throw new Error(error.message || 'LinkedIn sign-in failed');
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const updateProfile = async (updates: Partial<User['profile']>) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          bio: updates.bio,
          location: updates.location,
          education: updates.education,
          resume_url: updates.resume,
        })
        .eq('id', user.id);

      if (error) throw error;

      setUser({
        ...user,
        profile: { ...user.profile, ...updates },
      });
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  const updatePreferences = (updates: Partial<User['preferences']>) => {
    if (user) {
      const updatedUser = {
        ...user,
        preferences: { ...user.preferences, ...updates },
      };
      setUser(updatedUser);
    }
  };

  const value = {
    user,
    isLoading,
    signIn,
    signUp,
    signInWithGoogle,
    signInWithLinkedIn,
    signOut,
    updateProfile,
    updatePreferences,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
