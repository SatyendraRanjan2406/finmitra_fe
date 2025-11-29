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
  'PersonalDemographic',
  'IncomeEmployment',
  'BankingFinancialAccess',
  'CreditLiabilities',
  'SavingsInsurance',
  'ExpensesObligations',
  'BehavioralPsychometric',
  'GovernmentSchemeEligibility'
];

export const questionnaireQuestions: QuestionnaireQuestion[] = [
  // PersonalDemographic
  { id: 'full_name', field: 'full_name', label: 'Full Name', type: 'text', category: 'PersonalDemographic' },
  { id: 'age', field: 'age', label: 'Age (years)', type: 'number', category: 'PersonalDemographic', min: 18, max: 100 },
  { id: 'gender', field: 'gender', label: 'Gender', type: 'dropdown', options: ['Male', 'Female', 'Other'], category: 'PersonalDemographic' },
  { id: 'state', field: 'state', label: 'State', type: 'text', category: 'PersonalDemographic' },
  { id: 'city_district', field: 'city_district', label: 'City / District', type: 'text', category: 'PersonalDemographic' },
  { id: 'occupation_type', field: 'occupation_type', label: 'Occupation Type', type: 'dropdown', options: ['Gig Worker', 'Delivery Worker', 'Auto Driver', 'Small Retailer', 'Farmer', 'Other'], category: 'PersonalDemographic' },
  { id: 'marital_status', field: 'marital_status', label: 'Marital Status', type: 'dropdown', options: ['Married', 'Single', 'Other'], category: 'PersonalDemographic' },
  { id: 'children', field: 'children', label: 'Do you have children?', type: 'dropdown', options: ['Yes', 'No'], category: 'PersonalDemographic' },
  { id: 'dependents', field: 'dependents', label: 'Number of dependents', type: 'number', category: 'PersonalDemographic', min: 0, max: 20 },
  { id: 'education_level', field: 'education_level', label: 'Education Level', type: 'dropdown', options: ['None', 'School', 'Graduate', 'Post-Graduate', 'Other'], category: 'PersonalDemographic' },

  // IncomeEmployment
  { id: 'primary_income_source', field: 'primary_income_source', label: 'Primary Source of Income', type: 'dropdown', options: ['Swiggy Delivery', 'Zomato Delivery', 'Uber/Ola Driver', 'Self-employed', 'Farming', 'Other'], category: 'IncomeEmployment' },
  { id: 'monthly_income_range', field: 'monthly_income_range', label: 'Monthly Income Range', type: 'dropdown', options: ['Below 10k', '10-20k', '20-30k', 'Above 30k'], category: 'IncomeEmployment' },
  { id: 'working_days_per_month', field: 'working_days_per_month', label: 'Number of Working Days per Month', type: 'number', category: 'IncomeEmployment', min: 1, max: 31 },
  { id: 'income_variability', field: 'income_variability', label: 'Income Variability', type: 'dropdown', options: ['Stable', 'Fluctuates'], category: 'IncomeEmployment' },
  { id: 'mode_of_payment', field: 'mode_of_payment', label: 'Mode of Payment', type: 'dropdown', options: ['Cash', 'Bank Transfer', 'UPI'], category: 'IncomeEmployment' },

  // BankingFinancialAccess
  { id: 'has_bank_account', field: 'has_bank_account', label: 'Do you have a bank account?', type: 'boolean', category: 'BankingFinancialAccess' },
  { id: 'type_of_account', field: 'type_of_account', label: 'Type of Account', type: 'dropdown', options: ['Savings', 'Current', 'None'], category: 'BankingFinancialAccess' },
  { id: 'has_upi_wallet', field: 'has_upi_wallet', label: 'Do you have UPI / Digital Wallet?', type: 'boolean', category: 'BankingFinancialAccess' },
  { id: 'avg_monthly_bank_balance', field: 'avg_monthly_bank_balance', label: 'Average Monthly Bank Balance', type: 'dropdown', options: ['Below 5000', '5000-10000', '10000-25000', 'Above 25000'], category: 'BankingFinancialAccess' },
  { id: 'bank_txn_per_month', field: 'bank_txn_per_month', label: 'Number of Bank Transactions per Month', type: 'number', category: 'BankingFinancialAccess', min: 0, max: 200 },
  { id: 'has_credit_card_bnpl', field: 'has_credit_card_bnpl', label: 'Do you have access to Credit Card / BNPL?', type: 'boolean', category: 'BankingFinancialAccess' },

  // CreditLiabilities
  { id: 'existing_loans', field: 'existing_loans', label: 'Do you have any existing loans?', type: 'boolean', category: 'CreditLiabilities' },
  { id: 'type_of_loan', field: 'type_of_loan', label: 'Type of Loan', type: 'dropdown', options: ['Personal Loan', 'Vehicle Loan', 'Business Loan', 'Informal Loan', 'None'], category: 'CreditLiabilities' },
  { id: 'monthly_emi', field: 'monthly_emi', label: 'Monthly EMI or Repayment (₹)', type: 'number', category: 'CreditLiabilities', min: 0 },
  { id: 'missed_payments_6m', field: 'missed_payments_6m', label: 'Any missed payments in last 6 months?', type: 'boolean', category: 'CreditLiabilities' },
  { id: 'informal_borrowing', field: 'informal_borrowing', label: 'Informal borrowing from friends/family/lender?', type: 'boolean', category: 'CreditLiabilities' },

  // SavingsInsurance
  { id: 'regular_savings_habit', field: 'regular_savings_habit', label: 'Do you have a regular savings habit?', type: 'boolean', category: 'SavingsInsurance' },
  { id: 'savings_amount_per_month', field: 'savings_amount_per_month', label: 'Savings Amount per Month', type: 'dropdown', options: ['Below 1000', '1000-2000', '2000-5000', 'Above 5000'], category: 'SavingsInsurance' },
  { id: 'has_insurance', field: 'has_insurance', label: 'Do you have insurance?', type: 'text', category: 'SavingsInsurance' },
  { id: 'type_of_insurance', field: 'type_of_insurance', label: 'Type of Insurance', type: 'dropdown', options: ['Government', 'Private', 'Both', 'None'], category: 'SavingsInsurance' },
  { id: 'has_pension_pf', field: 'has_pension_pf', label: 'Do you have Pension / PF?', type: 'boolean', category: 'SavingsInsurance' },

  // ExpensesObligations
  { id: 'rent_per_month', field: 'rent_per_month', label: 'Rent per Month (₹)', type: 'number', category: 'ExpensesObligations', min: 0 },
  { id: 'utilities_expense', field: 'utilities_expense', label: 'Utilities Expense per Month (₹)', type: 'number', category: 'ExpensesObligations', min: 0 },
  { id: 'education_medical_expense', field: 'education_medical_expense', label: 'Education / Medical Expenses per Month (₹)', type: 'number', category: 'ExpensesObligations', min: 0 },
  { id: 'avg_household_spend', field: 'avg_household_spend', label: 'Average Monthly Household Spend (₹)', type: 'number', category: 'ExpensesObligations', min: 0 },
  { id: 'dependents_expense', field: 'dependents_expense', label: 'Dependents\' Expenses per Month (₹)', type: 'number', category: 'ExpensesObligations', min: 0 },

  // BehavioralPsychometric
  { id: 'set_monthly_savings_goals', field: 'set_monthly_savings_goals', label: 'Do you set monthly savings goals?', type: 'boolean', category: 'BehavioralPsychometric' },
  { id: 'track_expenses', field: 'track_expenses', label: 'Do you track your expenses?', type: 'boolean', category: 'BehavioralPsychometric' },
  { id: 'extra_income_behaviour', field: 'extra_income_behaviour', label: 'If you get extra income, what do you do?', type: 'dropdown', options: ['Save', 'Spend', 'Both'], category: 'BehavioralPsychometric' },
  { id: 'payment_miss_frequency', field: 'payment_miss_frequency', label: 'How often do you miss payments?', type: 'dropdown', options: ['Never', 'Sometimes', 'Often'], category: 'BehavioralPsychometric' },
  { id: 'digital_comfort_level', field: 'digital_comfort_level', label: 'How comfortable are you with digital apps? (1-5)', type: 'slider', category: 'BehavioralPsychometric', min: 1, max: 5, step: 1 },

  // GovernmentSchemeEligibility
  { id: 'has_aadhaar', field: 'has_aadhaar', label: 'Do you have Aadhaar?', type: 'boolean', category: 'GovernmentSchemeEligibility' },
  { id: 'has_pan', field: 'has_pan', label: 'Do you have PAN?', type: 'boolean', category: 'GovernmentSchemeEligibility' },
  { id: 'enrolled_in_scheme', field: 'enrolled_in_scheme', label: 'Enrolled in any Government Scheme?', type: 'boolean', category: 'GovernmentSchemeEligibility' },
  { id: 'scheme_names', field: 'scheme_names', label: 'Scheme Name(s)', type: 'text', category: 'GovernmentSchemeEligibility' },
  { id: 'monthly_govt_benefit', field: 'monthly_govt_benefit', label: 'Monthly Government Benefit (₹)', type: 'number', category: 'GovernmentSchemeEligibility', min: 0 },
];
