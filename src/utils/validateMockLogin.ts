// src/utils/validateMockLogin.ts
import { MOCK_PASSWORD, MOCK_USERNAME } from '../constants/mockCredentials';

export function validateMockLogin(username: string, password: string): boolean {
  // Compara usuário e senha com as credenciais mockadas [cite: 177]
  return username.trim() === MOCK_USERNAME && password === MOCK_PASSWORD;
}