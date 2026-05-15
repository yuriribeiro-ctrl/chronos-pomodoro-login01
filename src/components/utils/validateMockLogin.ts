// Importa as constantes para não deixar "admin/123456" soltos no código
import { MOCK_PASSWORD, MOCK_USERNAME } from '../constants/mockCredentials';

/**
 * Compara o usuário e senha digitados com as credenciais fixas (mock).
 * * @param username Valor digitado no campo de usuário (com trim para ignorar espaços vazios)
 * @param password Valor digitado no campo de senha
 * @returns true se os dados baterem, false caso contrário
 */
export function validateMockLogin(username: string, password: string): boolean {
  // O .trim() remove espaços acidentais antes ou depois do texto
  const isUsernameValid = username.trim() === MOCK_USERNAME;
  const isPasswordValid = password === MOCK_PASSWORD;

  return isUsernameValid && isPasswordValid;
}