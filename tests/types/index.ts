// Global Types & Interfaces

export interface ContactMessage {
  id?: string;
  first_name: string;
  last_name: string;
  email: string;
  subject: string;
  message: string;
  status?: 'NEW' | 'IN_PROGRESS' | 'RESOLVED';
  created_at?: string;
}

export interface TestUser {
  email: string;
  password: string;
  role: 'admin' | 'customer';
}

export interface TestConfig {
  baseURL: string;
  apiBaseURL: string;
  users: {
    admin: TestUser;
    customer: TestUser;
    customer2: TestUser;
  };
}