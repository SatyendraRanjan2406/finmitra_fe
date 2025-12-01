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

export const getUserPurchases = async (token: string) => {
  const response = await fetch(`${BASE_URL}finance/purchase/`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error('Failed to fetch user purchases');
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

export const getSuggestedProducts = async (token: string, ufhs_score: number | string) => {
  const response = await fetch(`${BASE_URL}finance/products/suggested/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ ufhs_score: ufhs_score }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: 'Failed to fetch suggested products' }));
    throw err;
  }

  return response.json();
};

export const getProductByName = async (token: string, productName: string) => {
  const response = await fetch(`${BASE_URL}finance/products/by-name/${encodeURIComponent(productName)}/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: 'Failed to fetch product details' }));
    throw err;
  }

  return response.json();
};

export const initiatePurchase = async (token: string, formData: FormData) => {
  const response = await fetch(`${BASE_URL}finance/purchase/initiate/`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: 'Failed to initiate purchase' }));
    throw err;
  }

  return response.json();
};

// GET endpoints to fetch existing questionnaire data for pre-population
const safeGet = async (url: string, token: string) => {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });

  if (response.status === 404) {
    return {};
  }

  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: 'Failed to fetch' }));
    throw err;
  }

  return response.json();
};

export const getPersonalDemographic = async (token: string) => safeGet(`${BASE_URL}finance/personal-demographic/`, token);
export const getIncomeEmployment = async (token: string) => safeGet(`${BASE_URL}finance/income-employment/`, token);
export const getBankingAccess = async (token: string) => safeGet(`${BASE_URL}finance/banking-access/`, token);
export const getCreditLiabilities = async (token: string) => safeGet(`${BASE_URL}finance/credit-liabilities/`, token);
export const getSavingsInsurance = async (token: string) => safeGet(`${BASE_URL}finance/savings-insurance/`, token);
export const getExpensesObligations = async (token: string) => safeGet(`${BASE_URL}finance/expenses-obligations/`, token);
export const getBehavioralPsychometric = async (token: string) => safeGet(`${BASE_URL}finance/behavioral-psychometric/`, token);
export const getGovernmentScheme = async (token: string) => safeGet(`${BASE_URL}finance/government-scheme/`, token);

export const getTrainingSections = async (token: string) => {
  const response = await fetch(`${BASE_URL}training/sections/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch training sections');
  }

  return response.json();
};
