import dotenv from 'dotenv';
import path from 'path';

const envName = process.env.ENV || 'qa';
dotenv.config({ path: path.resolve(__dirname, '..', `.env.${envName}`) });

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}`);
  return value;
}

export const env = {
  username: required('APP_USERNAME'),
  password: required('APP_PASSWORD'),
  apiBaseUrl: required('API_BASE_URL'),
  apiUsername: required('API_USERNAME'),
  apiPassword: required('API_PASSWORD'),
};