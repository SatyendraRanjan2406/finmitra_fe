const API_BASE = 'http://13.202.206.57/api';

// Mock mode - bypass API calls for development
const MOCK_MODE = false;

export const sendOTP = async (phoneNumber: string) => {
  if (MOCK_MODE) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: 'OTP sent successfully' };
  }
  
  const response = await fetch(`${API_BASE}/auth/send-otp/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone_number: phoneNumber }),
  });
  return response.json();
};

export const verifyOTP = async (phoneNumber: string, otpCode: string) => {
  if (MOCK_MODE) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      detail: 'OTP verified.',
      access: 'mock_access_token_' + Date.now(),
      refresh: 'mock_refresh_token_' + Date.now(),
      user: {
        id: 'mock_user_id',
        phone_number: phoneNumber
      }
    };
  }
  
  const response = await fetch(`${API_BASE}/auth/verify-otp/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone_number: phoneNumber, otp_code: otpCode }),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw error;
  }
  
  return response.json();
};

export const saveQuestionnaireAnswer = async (token: string, data: Record<string, any>) => {
  if (MOCK_MODE) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    console.log('Mock: Saved questionnaire answers:', data);
    return { success: true, message: 'Answers saved successfully' };
  }
  
  const response = await fetch(`${API_BASE}/questionnaire/save/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const calculateUHFSScore = async (token: string) => {
  if (MOCK_MODE) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      user_id: 'mock_user_id',
      components: {
        I: 0.65,
        F: 0.72,
        R: 0.58,
        P: 0.48,
        L: 0.55
      },
      weights: {
        I: 0.25,
        F: 0.25,
        R: 0.15,
        P: 0.2,
        L: 0.15
      },
      composite: 0.614,
      uhfs_score: 687,
      domain_risk: {
        income: 'Medium',
        financial_behavior: 'Low',
        reliability: 'Medium',
        protection: 'Medium',
        literacy: 'Medium'
      },
      overall_risk: 'Medium',
      saved: true
    };
  }
  
  const response = await fetch(`${API_BASE}/finance/uhfs-score/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  return response.json();
};

export const getUHFSScore = async (token: string) => {
  if (MOCK_MODE) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 600));
    return {
      user_id: 'mock_user_id',
      components: {
        I: 0.65,
        F: 0.72,
        R: 0.58,
        P: 0.48,
        L: 0.55
      },
      weights: {
        I: 0.25,
        F: 0.25,
        R: 0.15,
        P: 0.2,
        L: 0.15
      },
      composite: 0.614,
      uhfs_score: 687,
      domain_risk: {
        income: 'Medium',
        financial_behavior: 'Low',
        reliability: 'Medium',
        protection: 'Medium',
        literacy: 'Medium'
      },
      overall_risk: 'Medium',
      saved: true
    };
  }
  
  const response = await fetch(`${API_BASE}/finance/uhfs-score/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  return response.json();
};
