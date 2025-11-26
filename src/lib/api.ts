const API_BASE = 'http://localhost:8000/api';

export const sendOTP = async (phoneNumber: string) => {
  const response = await fetch(`${API_BASE}/auth/send-otp/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone_number: phoneNumber }),
  });
  return response.json();
};

export const verifyOTP = async (phoneNumber: string, otpCode: string) => {
  const response = await fetch(`${API_BASE}/auth/verify-otp/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone_number: phoneNumber, otp_code: otpCode }),
  });
  return response.json();
};

export const saveQuestionnaireAnswer = async (token: string, data: Record<string, any>) => {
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
  const response = await fetch(`${API_BASE}/finance/uhfs-score/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  return response.json();
};
