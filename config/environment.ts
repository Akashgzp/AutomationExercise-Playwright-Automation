export interface EnvironmentConfig {
  baseUrl: string;
}

export const environment: EnvironmentConfig = {
  baseUrl: process.env.BASE_URL || 'https://automationexercise.com',
};
