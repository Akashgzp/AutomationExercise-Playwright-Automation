export interface LoginValidationCase {
  id: string;
  description: string;
  email: string;
  password: string;
  expectedErrorType: 'missing-email' | 'missing-password' | 'invalid-credentials';
  expectedMessage?: string;
}

export interface SignupValidationCase {
  id: string;
  description: string;
  name: string;
  email: string;
  expectedErrorType: 'missing-name' | 'missing-email' | 'malformed-email';
}

export interface RegistrationProfile {
  name: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export const AUTH_MESSAGES = {
  invalidLogin: 'Your email or password is incorrect!',
  existingEmail: 'Email Address already exist!',
  accountCreated: 'Account Created!',
  accountDeleted: 'Account Deleted!',
} as const;

export const LOGIN_NEGATIVE_CASES: LoginValidationCase[] = [
  {
    id: 'TC_AUTH_02',
    description: 'missing email address',
    email: '',
    password: 'DummyPassword@123',
    expectedErrorType: 'missing-email',
  },
  {
    id: 'TC_AUTH_03',
    description: 'missing password',
    email: 'qa.candidate@example.com',
    password: '',
    expectedErrorType: 'missing-password',
  },
  {
    id: 'TC_AUTH_04',
    description: 'unregistered email and invalid password',
    email: 'unregistered_qa_user_999@example.com',
    password: 'WrongPassword@999',
    expectedErrorType: 'invalid-credentials',
    expectedMessage: AUTH_MESSAGES.invalidLogin,
  },
];

export const SIGNUP_NEGATIVE_CASES: SignupValidationCase[] = [
  {
    id: 'TC_AUTH_05',
    description: 'missing signup name',
    name: '',
    email: 'qa.signup@example.com',
    expectedErrorType: 'missing-name',
  },
  {
    id: 'TC_AUTH_06',
    description: 'missing signup email',
    name: 'QA Tester',
    email: '',
    expectedErrorType: 'missing-email',
  },
  {
    id: 'TC_AUTH_07',
    description: 'malformed email without @ symbol',
    name: 'QA Tester',
    email: 'plainaddress',
    expectedErrorType: 'malformed-email',
  },
  {
    id: 'TC_AUTH_08',
    description: 'malformed email with missing domain',
    name: 'QA Tester',
    email: 'user@',
    expectedErrorType: 'malformed-email',
  },
  {
    id: 'TC_AUTH_09',
    description: 'malformed email with missing username',
    name: 'QA Tester',
    email: '@example.com',
    expectedErrorType: 'malformed-email',
  },
];

export function createUniqueSignupLead() {
  const uniqueSuffix = `${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  return {
    name: 'QA Candidate',
    email: `qa_${uniqueSuffix}@example.com`,
  };
}

export function createUniqueRegistrationProfile(): RegistrationProfile {
  const lead = createUniqueSignupLead();
  return {
    name: lead.name,
    email: lead.email,
    password: 'TestUser@123',
    firstName: 'QA',
    lastName: 'Candidate',
    address: '100 Automation Lane',
    country: 'India',
    state: 'Uttar Pradesh',
    city: 'Varanasi',
    zipcode: '221001',
    mobileNumber: '9876543210',
  };
}
