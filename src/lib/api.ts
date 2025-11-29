import { BASE_URL } from './constants';

// Mock mode - bypass API calls for development
const MOCK_MODE = false;

export const sendOTP = async (phoneNumber: string) => {
  if (MOCK_MODE) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return { success: true, message: 'OTP sent successfully' };
  }
  
  const response = await fetch(`${BASE_URL}auth/send-otp/`, {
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
  
  const response = await fetch(`${BASE_URL}auth/verify-otp/`, {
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

// Questionnaire API endpoints for each category
export const savePersonalDemographic = async (token: string, data: Record<string, any>) => {
  const response = await fetch(`${BASE_URL}finance/personal-demographic/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw error;
  }
  return response.json();
};

export const saveIncomeEmployment = async (token: string, data: Record<string, any>) => {
  const response = await fetch(`${BASE_URL}finance/income-employment/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw error;
  }
  return response.json();
};

export const saveBankingAccess = async (token: string, data: Record<string, any>) => {
  const response = await fetch(`${BASE_URL}finance/banking-access/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw error;
  }
  return response.json();
};

export const saveCreditLiabilities = async (token: string, data: Record<string, any>) => {
  const response = await fetch(`${BASE_URL}finance/credit-liabilities/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw error;
  }
  return response.json();
};

export const saveSavingsInsurance = async (token: string, data: Record<string, any>) => {
  const response = await fetch(`${BASE_URL}finance/savings-insurance/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw error;
  }
  return response.json();
};

export const saveExpensesObligations = async (token: string, data: Record<string, any>) => {
  const response = await fetch(`${BASE_URL}finance/expenses-obligations/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw error;
  }
  return response.json();
};

export const saveBehavioralPsychometric = async (token: string, data: Record<string, any>) => {
  const response = await fetch(`${BASE_URL}finance/behavioral-psychometric/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw error;
  }
  return response.json();
};

export const saveGovernmentScheme = async (token: string, data: Record<string, any>) => {
  const response = await fetch(`${BASE_URL}finance/government-scheme/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const error = await response.json();
    throw error;
  }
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
  
  const response = await fetch(`${BASE_URL}finance/uhfs-score/`, {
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
  
  const response = await fetch(`${BASE_URL}finance/uhfs-score/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  return response.json();
};
