import { createContext } from 'react';

// Definimos o contrato do que o Contexto vai entregar para o App
export type AuthContextValue = {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
};

// Criamos o contexto inicializado como null
// É importante exportar para que o Provider e o Hook possam enxergá-lo
export const AuthContext = createContext<AuthContextValue | null>(null);