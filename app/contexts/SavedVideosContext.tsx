import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SavedVideosContextType {
  savedVideos: { [key: number]: boolean };
  toggleSave: (videoId: number) => void;
  isSaved: (videoId: number) => boolean;
  clearSavedVideos: () => void;
}

const SavedVideosContext = createContext<SavedVideosContextType | undefined>(undefined);

interface SavedVideosProviderProps {
  children: ReactNode;
}

export const SavedVideosProvider: React.FC<SavedVideosProviderProps> = ({ children }) => {
  const [savedVideos, setSavedVideos] = useState<{ [key: number]: boolean }>({
    // Mock some saved videos for demonstration
    1: true,
    3: true,
    5: true,
  });

  const toggleSave = (videoId: number) => {
    setSavedVideos(prev => ({
      ...prev,
      [videoId]: !prev[videoId]
    }));
  };

  const isSaved = (videoId: number) => {
    return savedVideos[videoId] || false;
  };

  const clearSavedVideos = () => {
    setSavedVideos({});
  };

  return (
    <SavedVideosContext.Provider value={{ savedVideos, toggleSave, isSaved, clearSavedVideos }}>
      {children}
    </SavedVideosContext.Provider>
  );
};

export const useSavedVideos = () => {
  const context = useContext(SavedVideosContext);
  if (context === undefined) {
    throw new Error('useSavedVideos must be used within a SavedVideosProvider');
  }
  return context;
};
