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
  'IncomeStability',
  'FinancialBehavior',
  'ReliabilityTenure',
  'ProtectionReadiness'
];

export const questionnaireQuestions: QuestionnaireQuestion[] = [
  // Step 1: Personal & Demographic
  { id: 'full_name', field: 'full_name', label: 'Full Name', type: 'text', category: 'PersonalDemographic' },
  { id: 'age', field: 'age', label: 'Age (years)', type: 'number', category: 'PersonalDemographic', min: 18, max: 100 },
  { id: 'gender', field: 'gender', label: 'Gender', type: 'dropdown', options: ['Male', 'Female', 'Other'], category: 'PersonalDemographic' },
  { id: 'state', field: 'state', label: 'State', type: 'text', category: 'PersonalDemographic' },
  { id: 'city_district', field: 'city_district', label: 'City / District', type: 'text', category: 'PersonalDemographic' },
  { id: 'occupation_type', field: 'occupation_type', label: 'Occupation Type', type: 'dropdown', options: ['Gig worker', 'Delivery Worker', 'Auto Driver', 'Small Retailer', 'Farmer', 'Other'], category: 'PersonalDemographic' },
  { id: 'marital_status', field: 'marital_status', label: 'Marital Status', type: 'dropdown', options: ['Married', 'Single', 'Other'], category: 'PersonalDemographic' },
  { id: 'children', field: 'children', label: 'Do you have children?', type: 'dropdown', options: ['Yes', 'No'], category: 'PersonalDemographic' },
  { id: 'dependents', field: 'dependents', label: 'Number of dependents', type: 'number', category: 'PersonalDemographic', min: 0, max: 20 },
  { id: 'education_level', field: 'education_level', label: 'Education Level', type: 'dropdown', options: ['None', 'School', 'Graduate', 'Post-Graduate', 'Other'], category: 'PersonalDemographic' },

  // Step 2: Income & Employment
  { id: 'primary_income_source', field: 'primary_income_source', label: 'Primary Source of Income', type: 'dropdown', options: ['Swiggy', 'Zomato', 'Uber', 'Ola', 'Rapido', 'Amazon Flex', 'Dunzo', 'BigBasket', 'Other'], category: 'IncomeEmployment' },

  // Step 3: Income Stability
  { id: 'monthly_income', field: 'monthly_income', label: 'Monthly Income Range', type: 'dropdown', options: ['₹5,000–10,000', '₹10,001–20,000', '₹20,001–30,000', '₹30,001–50,000', '₹50,000+'], category: 'IncomeStability' },
  { id: 'income_drop_frequency', field: 'income_drop_frequency', label: 'Income drop frequency in last 3 months', type: 'dropdown', options: ['Never', 'Once', 'Often', 'Almost every month'], category: 'IncomeStability' },
  { id: 'working_days_per_week', field: 'working_days_per_week', label: 'Average working days per week', type: 'dropdown', options: ['1–2 days', '3–4 days', '5–6 days', 'Every day'], category: 'IncomeStability' },
  { id: 'income_trend', field: 'income_trend', label: 'Income Trend over past 6 months', type: 'dropdown', options: ['Increased', 'Stable', 'Decreased'], category: 'IncomeStability' },

  // Step 4: Financial Behavior
  { id: 'monthly_savings', field: 'monthly_savings', label: 'Monthly Savings', type: 'dropdown', options: ['No savings', 'Below ₹1,000', '₹1,000–₹3,000', '₹3,000–₹5,000', 'Above ₹5,000'], category: 'FinancialBehavior' },
  { id: 'saving_methods', field: 'saving_methods', label: 'Saving Methods', type: 'multi-select', options: ['Bank account', 'Cash at home', 'Chit fund', 'Post office', 'Digital wallet', 'Other'], category: 'FinancialBehavior' },
  { id: 'missed_payments', field: 'missed_payments', label: 'Have you missed any payments in the last 3 months?', type: 'dropdown', options: ['Yes', 'No', 'Not applicable'], category: 'FinancialBehavior' },
  { id: 'bill_payment_timeliness', field: 'bill_payment_timeliness', label: 'Bill Payment Timeliness', type: 'dropdown', options: ['Always', 'Usually', 'Sometimes', 'Rarely'], category: 'FinancialBehavior' },

  // Step 5: Reliability & Tenure
  { id: 'platform_tenure', field: 'platform_tenure', label: 'How long have you been on this platform?', type: 'dropdown', options: ['Less than 3 months', '3–6 months', '6–12 months', '1–2 years', 'More than 2 years'], category: 'ReliabilityTenure' },
  { id: 'active_days_per_week', field: 'active_days_per_week', label: 'Active Days per Week', type: 'dropdown', options: ['1–2', '3–4', '5–6', '7'], category: 'ReliabilityTenure' },
  { id: 'cancellation_frequency', field: 'cancellation_frequency', label: 'How often do you cancel orders/rides?', type: 'dropdown', options: ['Never', 'Rarely', 'Sometimes', 'Often'], category: 'ReliabilityTenure' },
  { id: 'customer_rating', field: 'customer_rating', label: 'Your Customer Rating', type: 'dropdown', options: ['Below 3', '3', '3.5', '4', '4.5', '5'], category: 'ReliabilityTenure' },

  // Step 6: Protection Readiness
  { id: 'has_health_insurance', field: 'has_health_insurance', label: 'Do you have health insurance?', type: 'dropdown', options: ['Yes', 'No', 'Not sure'], category: 'ProtectionReadiness' },
  { id: 'has_accident_life_insurance', field: 'has_accident_life_insurance', label: 'Do you have accident/life insurance?', type: 'dropdown', options: ['Yes', 'No', 'Not sure'], category: 'ProtectionReadiness' },
  { id: 'emergency_expense_handling', field: 'emergency_expense_handling', label: 'How quickly can you handle an emergency expense?', type: 'dropdown', options: ['Immediately', 'Within 1 week', 'Within 1 month', 'Cannot handle'], category: 'ProtectionReadiness' },
  { id: 'current_savings_fund', field: 'current_savings_fund', label: 'Current Emergency Savings', type: 'dropdown', options: ['None', 'Below ₹1,000', '₹1,001–5,000', '₹5,001–10,000', 'Above ₹10,000'], category: 'ProtectionReadiness' },
];
