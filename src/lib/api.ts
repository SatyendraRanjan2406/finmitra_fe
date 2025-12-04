import { BASE_URL } from './constants';
import { toast } from 'sonner';

// Face Enrollment API
export const enrollFace = async (token: string, faceImage: Blob, phoneNumber: string) => {
  const formData = new FormData();
  formData.append('face_image', faceImage, 'face.jpg');
  formData.append('phone_number', phoneNumber);
  
  const response = await fetch(`${BASE_URL}auth/face/enroll/`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
    body: formData,
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw error;
  }
  
  return response.json();
};

// Face Login API
export const loginWithFace = async (faceImage: Blob) => {
  const formData = new FormData();
  formData.append('face_image', faceImage, 'face.jpg');
  
  const response = await fetch(`${BASE_URL}auth/face/login/`, {
    method: 'POST',
    body: formData,
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw error;
  }
  
  return response.json();
};

// Mock mode - bypass API calls for development
const MOCK_MODE = false;

// Handle 401 errors by logging out the user
const handleUnauthorized = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  localStorage.removeItem('user_id');
  localStorage.removeItem('needs_questionnaire');
  toast.error('Session expired. Please login again.');
  window.location.href = '/';
};

// Wrapper for fetch that handles 401 errors
const authenticatedFetch = async (url: string, options: RequestInit = {}) => {
  const response = await fetch(url, options);
  
  if (response.status === 401) {
    handleUnauthorized();
    throw new Error('Unauthorized');
  }
  
  return response;
};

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
  const response = await authenticatedFetch(`${BASE_URL}finance/purchase/`, {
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
  const response = await authenticatedFetch(`${BASE_URL}finance/personal-demographic/`, {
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
  const response = await authenticatedFetch(`${BASE_URL}finance/income-employment/`, {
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
  const response = await authenticatedFetch(`${BASE_URL}finance/banking-access/`, {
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
  const response = await authenticatedFetch(`${BASE_URL}finance/credit-liabilities/`, {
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
  const response = await authenticatedFetch(`${BASE_URL}finance/savings-insurance/`, {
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
  const response = await authenticatedFetch(`${BASE_URL}finance/expenses-obligations/`, {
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
  const response = await authenticatedFetch(`${BASE_URL}finance/behavioral-psychometric/`, {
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
  const response = await authenticatedFetch(`${BASE_URL}finance/government-scheme/`, {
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
  
  const response = await authenticatedFetch(`${BASE_URL}finance/uhfs-score/`, {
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
  
  const response = await authenticatedFetch(`${BASE_URL}finance/uhfs-score/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });
  return response.json();
};

export const getSuggestedProducts = async (token: string, ufhs_score: number | string) => {
  const response = await authenticatedFetch(`${BASE_URL}finance/products/suggested/`, {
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

// Risk Recommendation API
export const getRiskRecommendation = async (token: string, risk: string, riskLevel: string) => {
  const response = await authenticatedFetch(`${BASE_URL}finance/risk-recommendation/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ risk, risk_level: riskLevel }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({ detail: 'Failed to fetch risk recommendation' }));
    throw err;
  }

  return response.json();
};

export const getProductByName = async (token: string, productName: string) => {
  const response = await authenticatedFetch(`${BASE_URL}finance/products/by-name/${encodeURIComponent(productName)}/`, {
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
  const response = await authenticatedFetch(`${BASE_URL}finance/purchase/initiate/`, {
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
  const response = await authenticatedFetch(url, {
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

// AI Chatbot APIs
export const initAIChatSession = async (token: string) => {
  const response = await authenticatedFetch(`${BASE_URL}aichat/finmate/init/`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });
  
  if (!response.ok) {
    throw new Error('Failed to initialize chat session');
  }
  
  return response.json();
};

export const sendAIChatMessage = async (
  token: string, 
  sessionId: number, 
  message: string,
  files?: File[]
) => {
  let response;
  
  if (files && files.length > 0) {
    // Use FormData for file uploads
    const formData = new FormData();
    formData.append('session_id', sessionId.toString());
    formData.append('message', message);
    
    files.forEach((file, index) => {
      formData.append(`file_${index + 1}`, file);
    });
    
    response = await authenticatedFetch(`${BASE_URL}aichat/finmate/chat/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });
  } else {
    // Use JSON for text-only messages
    response = await authenticatedFetch(`${BASE_URL}aichat/finmate/chat/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        session_id: sessionId,
        message: message,
      }),
    });
  }
  
  if (!response.ok) {
    throw new Error('Failed to send chat message');
  }
  
  return response.json();
};

// Voice Chat API
export interface VoiceResponse {
  audioUrl?: string;
  text?: string;
  transcribed_text?: string;
  warning?: string;
  error?: string;
}

export const sendVoiceMessage = async (
  token: string,
  audioBlob: Blob,
  language: string = 'en-IN'
): Promise<VoiceResponse> => {
  const formData = new FormData();
  formData.append('audio', audioBlob, 'recording.wav');
  formData.append('language', language);

  const response = await authenticatedFetch(`${BASE_URL}aichat/voice/ask`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to send voice message');
  }

  const contentType = response.headers.get('content-type') || '';
  
  // If response is audio (check content-type or clone and peek at bytes)
  if (contentType.includes('audio/') || contentType.includes('mpeg')) {
    const audioResponseBlob = await response.blob();
    const audioUrl = URL.createObjectURL(audioResponseBlob);
    return { audioUrl };
  }
  
  // Clone response to check if it's binary audio (ID3 = MP3 header)
  const clonedResponse = response.clone();
  const arrayBuffer = await clonedResponse.arrayBuffer();
  const firstBytes = new Uint8Array(arrayBuffer.slice(0, 3));
  const isMP3 = firstBytes[0] === 0x49 && firstBytes[1] === 0x44 && firstBytes[2] === 0x33; // "ID3"
  
  if (isMP3) {
    const audioResponseBlob = new Blob([arrayBuffer], { type: 'audio/mpeg' });
    const audioUrl = URL.createObjectURL(audioResponseBlob);
    return { audioUrl };
  }
  
  // Otherwise parse as JSON (text response or error)
  const text = new TextDecoder().decode(arrayBuffer);
  return JSON.parse(text);
};

// Training API endpoints
export const getTrainingSections = async (token: string) => {
  const response = await authenticatedFetch(`${BASE_URL}training/sections/`, {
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

export const getTrainingSectionDetails = async (token: string, sectionId: number) => {
  const response = await authenticatedFetch(`${BASE_URL}training/sections/${sectionId}/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch training section details');
  }

  return response.json();
};

export const updateTrainingProgress = async (
  token: string, 
  trainingId: number, 
  action: 'start' | 'video_completed' | 'questions_started' | 'questions_completed' | 'complete',
  currentVideoIndex?: number
) => {
  const body: any = { training_id: trainingId, action };
  if (currentVideoIndex !== undefined) {
    body.current_video_index = currentVideoIndex;
  }

  const response = await authenticatedFetch(`${BASE_URL}training/progress/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error('Failed to update training progress');
  }

  return response.json();
};

export const submitTrainingAnswer = async (
  token: string,
  trainingId: number,
  questionId: number,
  selectedOptions?: number[],
  inputText?: string,
  uploadedFile?: File
) => {
  if (uploadedFile) {
    // For file uploads, use FormData
    const formData = new FormData();
    formData.append('training_id', trainingId.toString());
    formData.append('question_id', questionId.toString());
    formData.append('uploaded_file', uploadedFile);

    const response = await authenticatedFetch(`${BASE_URL}training/submit-answer/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Failed to submit answer');
    }

    return response.json();
  } else {
    // For text or MCQ answers, use JSON
    const body: any = { training_id: trainingId, question_id: questionId };
    if (selectedOptions) {
      body.selected_options = selectedOptions;
    }
    if (inputText) {
      body.input_text = inputText;
    }

    const response = await authenticatedFetch(`${BASE_URL}training/submit-answer/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error('Failed to submit answer');
    }

    return response.json();
  }
};

export const getTrainingProgress = async (token: string) => {
  const response = await authenticatedFetch(`${BASE_URL}training/progress/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch training progress');
  }

  return response.json();
};
