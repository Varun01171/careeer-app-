import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';

interface BookmarkedJob {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  workMode: string;
  bookmarkedAt: string;
}

interface BookmarkContextType {
  bookmarkedJobs: BookmarkedJob[];
  isBookmarked: (jobId: string) => boolean;
  addBookmark: (job: BookmarkedJob) => void;
  removeBookmark: (jobId: string) => void;
  clearAllBookmarks: () => void;
}

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export const useBookmarks = () => {
  const context = useContext(BookmarkContext);
  if (context === undefined) {
    throw new Error('useBookmarks must be used within a BookmarkProvider');
  }
  return context;
};

interface BookmarkProviderProps {
  children: ReactNode;
}

export const BookmarkProvider: React.FC<BookmarkProviderProps> = ({ children }) => {
  const [bookmarkedJobs, setBookmarkedJobs] = useState<BookmarkedJob[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    // Load bookmarks from localStorage when user changes
    if (user) {
      const savedBookmarks = localStorage.getItem(`placemint_bookmarks_${user.id}`);
      if (savedBookmarks) {
        setBookmarkedJobs(JSON.parse(savedBookmarks));
      }
    } else {
      setBookmarkedJobs([]);
    }
  }, [user]);

  useEffect(() => {
    // Save bookmarks to localStorage whenever they change
    if (user) {
      localStorage.setItem(`placemint_bookmarks_${user.id}`, JSON.stringify(bookmarkedJobs));
    }
  }, [bookmarkedJobs, user]);

  const isBookmarked = (jobId: string): boolean => {
    return bookmarkedJobs.some(job => job.id === jobId);
  };

  const addBookmark = (job: BookmarkedJob) => {
    if (!isBookmarked(job.id)) {
      setBookmarkedJobs(prev => [...prev, { ...job, bookmarkedAt: new Date().toISOString() }]);
    }
  };

  const removeBookmark = (jobId: string) => {
    setBookmarkedJobs(prev => prev.filter(job => job.id !== jobId));
  };

  const clearAllBookmarks = () => {
    setBookmarkedJobs([]);
  };

  const value = {
    bookmarkedJobs,
    isBookmarked,
    addBookmark,
    removeBookmark,
    clearAllBookmarks
  };

  return (
    <BookmarkContext.Provider value={value}>
      {children}
    </BookmarkContext.Provider>
  );
};