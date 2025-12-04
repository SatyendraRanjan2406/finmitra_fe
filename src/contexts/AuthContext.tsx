import React, { createContext, useContext, useState, useEffect } from 'react';

interface UserProfile {
  id: string;
  phone_number?: string;
  full_name?: string;
  age?: number;
  gender?: string;
  state?: string;
  city_district?: string;
}

interface AuthContextType {
  accessToken: string | null;
  refreshToken: string | null;
  userId: string | null;
  userProfile: UserProfile | null;
  isAuthenticated: boolean;
  initialized: boolean;
  needsQuestionnaire: boolean;
  login: (access: string, refresh: string, user: UserProfile, needsQues: boolean) => void;
  logout: () => void;
  completeQuestionnaire: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [needsQuestionnaire, setNeedsQuestionnaire] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    const refresh = localStorage.getItem('refresh_token');
    const uid = localStorage.getItem('user_id');
    const needsQues = localStorage.getItem('needs_questionnaire') === 'true';
    const storedProfile = localStorage.getItem('user_profile');
    
    if (token && refresh) {
      setAccessToken(token);
      setRefreshToken(refresh);
      setUserId(uid);
      setNeedsQuestionnaire(needsQues);
      if (storedProfile) {
        try {
          setUserProfile(JSON.parse(storedProfile));
        } catch (e) {
          console.error('Failed to parse user profile', e);
        }
      }
    }
    setInitialized(true);
  }, []);

  const login = (access: string, refresh: string, user: UserProfile, needsQues: boolean) => {
    localStorage.setItem('access_token', access);
    localStorage.setItem('refresh_token', refresh);
    localStorage.setItem('user_id', user.id);
    localStorage.setItem('needs_questionnaire', needsQues.toString());
    localStorage.setItem('user_profile', JSON.stringify(user));
    setAccessToken(access);
    setRefreshToken(refresh);
    setUserId(user.id);
    setUserProfile(user);
    setNeedsQuestionnaire(needsQues);
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_id');
    localStorage.removeItem('needs_questionnaire');
    localStorage.removeItem('user_profile');
    setAccessToken(null);
    setRefreshToken(null);
    setUserId(null);
    setUserProfile(null);
    setNeedsQuestionnaire(false);
  };

  const completeQuestionnaire = () => {
    localStorage.setItem('needs_questionnaire', 'false');
    setNeedsQuestionnaire(false);
  };

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        refreshToken,
        userId,
        userProfile,
        isAuthenticated: !!accessToken,
        initialized,
        needsQuestionnaire,
        login,
        logout,
        completeQuestionnaire,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};