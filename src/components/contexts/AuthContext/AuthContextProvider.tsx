import { useCallback, useMemo, useState, type ReactNode } from 'react';
// Importamos o AuthContext do arquivo de definição, não do index, para evitar loops
import { AuthContext } from '../AuthContext/index'; 
import { validateMockLogin } from '../../utils/validateMockLogin';

const STORAGE_KEY = "chronos-auth";

interface AuthContextProviderProps {
  children: ReactNode;
}

export function AuthContextProvider({ children }: AuthContextProviderProps) {
  // Inicializa o estado verificando o sessionStorage para manter o login após o F5
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem(STORAGE_KEY) === '1';
  });

  // Função de login que utiliza a validação mock externa
  const login = useCallback((username: string, password: string) => {
    const isLoginOk = validateMockLogin(username, password);

    if (isLoginOk) {
      sessionStorage.setItem(STORAGE_KEY, '1');
      setIsAuthenticated(true);
    }

    return isLoginOk;
  }, []);

  // Função de logout para limpar a sessão
  const logout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    setIsAuthenticated(false);
  }, []);

  // Memoriza o valor do contexto para evitar re-renderizações desnecessárias
  const contextValue = useMemo(() => ({
    isAuthenticated,
    login,
    logout 
  }), [isAuthenticated, login, logout]);

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}