import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  accessToken: string | null;
  refreshToken: string | null;
  userId: string | null;
  isAuthenticated: boolean;
  initialized: boolean;
  needsQuestionnaire: boolean;
  login: (access: string, refresh: string, userId: string, needsQues: boolean) => void;
  logout: () => void;
  completeQuestionnaire: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [needsQuestionnaire, setNeedsQuestionnaire] = useState(false);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    const refresh = localStorage.getItem('refresh_token');
    const uid = localStorage.getItem('user_id');
    const needsQues = localStorage.getItem('needs_questionnaire') === 'true';
    
    if (token && refresh) {
      setAccessToken(token);
      setRefreshToken(refresh);
      setUserId(uid);
      setNeedsQuestionnaire(needsQues);
    }
    setInitialized(true);
  }, []);

  const login = (access: string, refresh: string, userId: string, needsQues: boolean) => {
    localStorage.setItem('access_token', access);
    localStorage.setItem('refresh_token', refresh);
    localStorage.setItem('user_id', userId);
    localStorage.setItem('needs_questionnaire', needsQues.toString());
    setAccessToken(access);
    setRefreshToken(refresh);
    setUserId(userId);
    setNeedsQuestionnaire(needsQues);
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_id');
    localStorage.removeItem('needs_questionnaire');
    setAccessToken(null);
    setRefreshToken(null);
    setUserId(null);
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
