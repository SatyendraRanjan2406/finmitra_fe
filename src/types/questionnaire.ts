export interface QuestionnaireQuestion {
  id: string;
  field: string;
  label: string;
  type: 'text' | 'number' | 'dropdown' | 'boolean' | 'slider' | 'multi-select';
  options?: string[];
  min?: number;
  max?: number;
  step?: number;
  category: string;
}

export const questionnaireCategories = [
  'Personal & Demographic',
  'Income & Employment',
  'Banking & Financial Access',
  'Credit & Liabilities',
  'Savings & Insurance',
  'Expenses & Obligations',
  'Behavioral / Psychometric',
  'Government & Scheme Eligibility'
];

export const questionnaireQuestions: QuestionnaireQuestion[] = [
  // Personal & Demographic
  { id: 'full_name', field: 'full_name', label: 'Full Name', type: 'text', category: 'Personal & Demographic' },
  { id: 'age', field: 'age', label: 'Age (years)', type: 'number', category: 'Personal & Demographic', min: 18, max: 100 },
  { id: 'gender', field: 'gender', label: 'Gender', type: 'dropdown', options: ['Male', 'Female', 'Other'], category: 'Personal & Demographic' },
  { id: 'state', field: 'state', label: 'State', type: 'dropdown', options: ['Maharashtra', 'Karnataka', 'Tamil Nadu', 'Delhi', 'Gujarat', 'Other'], category: 'Personal & Demographic' },
  { id: 'city', field: 'city', label: 'City / District', type: 'text', category: 'Personal & Demographic' },
  { id: 'occupation_type', field: 'occupation_type', label: 'Occupation Type', type: 'dropdown', options: ['Gig worker', 'Small retailer', 'Farmer', 'Other'], category: 'Personal & Demographic' },
  { id: 'marital_status', field: 'marital_status', label: 'Marital Status', type: 'dropdown', options: ['Married', 'Single', 'Other'], category: 'Personal & Demographic' },
  { id: 'children', field: 'children', label: 'Do you have children?', type: 'dropdown', options: ['No', 'Yes - Son(s)', 'Yes - Daughter(s)', 'Yes - Both'], category: 'Personal & Demographic' },
  { id: 'dependents', field: 'dependents', label: 'Number of dependents', type: 'number', category: 'Personal & Demographic', min: 0, max: 20 },
  { id: 'education_level', field: 'education_level', label: 'Education Level', type: 'dropdown', options: ['None', 'School', 'College', 'Graduate', 'Other'], category: 'Personal & Demographic' },

  // Income & Employment
  { id: 'primary_income_source', field: 'primary_income_source', label: 'Primary Source of Income', type: 'dropdown', options: ['Swiggy', 'Zomato', 'Self-employed', 'Farming', 'Other'], category: 'Income & Employment' },
  { id: 'monthly_income_range', field: 'monthly_income_range', label: 'Monthly Income Range', type: 'dropdown', options: ['< ₹10,000', '₹10,000 - ₹20,000', '₹20,000 - ₹30,000', '> ₹30,000'], category: 'Income & Employment' },
  { id: 'working_days_per_month', field: 'working_days_per_month', label: 'Number of Working Days per Month', type: 'number', category: 'Income & Employment', min: 1, max: 31 },
  { id: 'income_variability', field: 'income_variability', label: 'Income Variability', type: 'dropdown', options: ['Same every month', 'Fluctuates'], category: 'Income & Employment' },
  { id: 'payment_mode', field: 'payment_mode', label: 'Mode of Payment', type: 'dropdown', options: ['Cash', 'Bank Transfer', 'UPI'], category: 'Income & Employment' },

  // Banking & Financial Access
  { id: 'has_bank_account', field: 'has_bank_account', label: 'Do you have a bank account?', type: 'boolean', category: 'Banking & Financial Access' },
  { id: 'account_type', field: 'account_type', label: 'Type of Account', type: 'dropdown', options: ['Savings', 'Current', 'None'], category: 'Banking & Financial Access' },
  { id: 'has_upi_wallet', field: 'has_upi_wallet', label: 'Do you have UPI / Digital Wallet?', type: 'boolean', category: 'Banking & Financial Access' },
  { id: 'avg_bank_balance', field: 'avg_bank_balance', label: 'Average Monthly Bank Balance (₹)', type: 'slider', category: 'Banking & Financial Access', min: 0, max: 100000, step: 1000 },
  { id: 'bank_transactions_per_month', field: 'bank_transactions_per_month', label: 'Number of Bank Transactions per Month', type: 'number', category: 'Banking & Financial Access', min: 0, max: 200 },
  { id: 'has_credit_card', field: 'has_credit_card', label: 'Do you have access to Credit Card / BNPL?', type: 'boolean', category: 'Banking & Financial Access' },

  // Credit & Liabilities
  { id: 'has_existing_loan', field: 'has_existing_loan', label: 'Do you have any existing loans?', type: 'boolean', category: 'Credit & Liabilities' },
  { id: 'loan_type', field: 'loan_type', label: 'Type of Loan', type: 'dropdown', options: ['Personal', 'Vehicle', 'Business', 'Informal', 'None'], category: 'Credit & Liabilities' },
  { id: 'monthly_emi', field: 'monthly_emi', label: 'Monthly EMI or Repayment (₹)', type: 'number', category: 'Credit & Liabilities', min: 0 },
  { id: 'missed_payments', field: 'missed_payments', label: 'Any missed payments in last 6 months?', type: 'boolean', category: 'Credit & Liabilities' },
  { id: 'informal_borrowing', field: 'informal_borrowing', label: 'Informal borrowing from friends/family/lender?', type: 'boolean', category: 'Credit & Liabilities' },

  // Savings & Insurance
  { id: 'regular_savings', field: 'regular_savings', label: 'Do you have a regular savings habit?', type: 'boolean', category: 'Savings & Insurance' },
  { id: 'savings_per_month', field: 'savings_per_month', label: 'Savings Amount per Month (₹)', type: 'slider', category: 'Savings & Insurance', min: 0, max: 50000, step: 500 },
  { id: 'has_insurance', field: 'has_insurance', label: 'Do you have insurance?', type: 'multi-select', options: ['Health', 'Life', 'Accident', 'None'], category: 'Savings & Insurance' },
  { id: 'insurance_type', field: 'insurance_type', label: 'Type of Insurance', type: 'dropdown', options: ['Government', 'Private', 'None'], category: 'Savings & Insurance' },
  { id: 'has_pension', field: 'has_pension', label: 'Do you have Pension / PF?', type: 'boolean', category: 'Savings & Insurance' },

  // Expenses & Obligations
  { id: 'rent_per_month', field: 'rent_per_month', label: 'Rent per Month (₹)', type: 'slider', category: 'Expenses & Obligations', min: 0, max: 50000, step: 500 },
  { id: 'utilities_per_month', field: 'utilities_per_month', label: 'Utilities per Month (₹)', type: 'slider', category: 'Expenses & Obligations', min: 0, max: 20000, step: 500 },
  { id: 'education_medical_expenses', field: 'education_medical_expenses', label: 'Education / Medical Expenses per Month (₹)', type: 'slider', category: 'Expenses & Obligations', min: 0, max: 30000, step: 500 },
  { id: 'monthly_household_spend', field: 'monthly_household_spend', label: 'Average Monthly Household Spend (₹)', type: 'slider', category: 'Expenses & Obligations', min: 0, max: 100000, step: 1000 },
  { id: 'dependents_expenses', field: 'dependents_expenses', label: 'Dependents\' Expenses per Month (₹)', type: 'slider', category: 'Expenses & Obligations', min: 0, max: 50000, step: 500 },

  // Behavioral / Psychometric
  { id: 'sets_savings_goals', field: 'sets_savings_goals', label: 'Do you set monthly savings goals?', type: 'boolean', category: 'Behavioral / Psychometric' },
  { id: 'tracks_expenses', field: 'tracks_expenses', label: 'Do you track your expenses?', type: 'boolean', category: 'Behavioral / Psychometric' },
  { id: 'extra_income_behavior', field: 'extra_income_behavior', label: 'If you get extra income, do you save or spend it?', type: 'dropdown', options: ['Save', 'Spend', 'Both'], category: 'Behavioral / Psychometric' },
  { id: 'payment_miss_frequency', field: 'payment_miss_frequency', label: 'How often do you miss payments?', type: 'dropdown', options: ['Never', 'Sometimes', 'Often'], category: 'Behavioral / Psychometric' },
  { id: 'digital_comfort', field: 'digital_comfort', label: 'How comfortable are you with digital apps? (1-5)', type: 'slider', category: 'Behavioral / Psychometric', min: 1, max: 5, step: 1 },

  // Government & Scheme Eligibility
  { id: 'has_aadhaar', field: 'has_aadhaar', label: 'Do you have Aadhaar?', type: 'boolean', category: 'Government & Scheme Eligibility' },
  { id: 'has_pan', field: 'has_pan', label: 'Do you have PAN?', type: 'boolean', category: 'Government & Scheme Eligibility' },
  { id: 'enrolled_govt_scheme', field: 'enrolled_govt_scheme', label: 'Enrolled in any Government Scheme?', type: 'boolean', category: 'Government & Scheme Eligibility' },
  { id: 'scheme_names', field: 'scheme_names', label: 'Scheme Name(s)', type: 'text', category: 'Government & Scheme Eligibility' },
  { id: 'monthly_govt_benefit', field: 'monthly_govt_benefit', label: 'Monthly Government Benefit (₹)', type: 'number', category: 'Government & Scheme Eligibility', min: 0 },
];
