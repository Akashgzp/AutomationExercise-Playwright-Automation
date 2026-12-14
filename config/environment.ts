export interface EnvironmentConfig {
  baseUrl: string;
}

const DEFAULT_BASE_URL = 'https://automationexercise.com';

export const environment: EnvironmentConfig = {
  baseUrl: process.env.BASE_URL?.trim() || DEFAULT_BASE_URL,
};
