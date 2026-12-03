import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

declare const process: {
  env: { EXPO_PUBLIC_API_URL?: string };
};

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000/api/v1';

export type AuthUser = {
  id: string;
  email?: string;
  phone?: string;
  [key: string]: unknown;
};

type AuthResponse = {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
};

type RequestOptions = Omit<RequestInit, 'headers'> & {
  headers?: Record<string, string>;
};

type AuthContextValue = {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  signup: (details: Record<string, unknown>) => Promise<AuthUser>;
  requestOtp: (phone: string) => Promise<{ devCode?: string }>;
  verifyOtp: (phone: string, code: string) => Promise<AuthUser>;
  loginWithGoogle: (idToken: string) => Promise<AuthUser>;
  logout: () => Promise<void>;
  apiFetch: (path: string, options?: RequestOptions) => Promise<Response>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function readResponse<T>(response: Response): Promise<T> {
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      body && typeof body.message === 'string'
        ? body.message
        : `Request failed (${response.status})`;
    throw new Error(message);
  }
  return body as T;
}

export function AuthProvider({ children }: React.PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const refreshToken = useRef<string | null>(null);
  const refreshInFlight = useRef<Promise<string | null> | null>(null);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const acceptAuth = useCallback((result: AuthResponse) => {
    setAccessToken(result.accessToken);
    refreshToken.current = result.refreshToken;
    setUser(result.user);
    return result.user;
  }, []);

  const refresh = useCallback((): Promise<string | null> => {
    if (refreshInFlight.current) return refreshInFlight.current;
    const currentRefreshToken = refreshToken.current;
    if (!currentRefreshToken) return Promise.resolve(null);

    refreshInFlight.current = fetch(`${API_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken: currentRefreshToken }),
    })
      .then(response => readResponse<AuthResponse>(response))
      .then(result => {
        acceptAuth(result);
        return result.accessToken;
      })
      .catch(() => {
        setAccessToken(null);
        refreshToken.current = null;
        setUser(null);
        return null;
      })
      .finally(() => {
        refreshInFlight.current = null;
      });

    return refreshInFlight.current;
  }, [acceptAuth]);

  const apiFetch = useCallback(
    async (path: string, options: RequestOptions = {}) => {
      const send = (token: string | null) =>
        fetch(`${API_URL}${path.startsWith('/') ? path : `/${path}`}`, {
          ...options,
          headers: {
            'Content-Type': 'application/json',
            ...options.headers,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        });

      let response = await send(accessToken);
      if (response.status === 401 && refreshToken.current) {
        const freshToken = await refresh();
        if (freshToken) response = await send(freshToken);
      }
      return response;
    },
    [accessToken, refresh],
  );

  const authenticate = useCallback(
    async (path: string, body: Record<string, unknown>) => {
      const response = await fetch(`${API_URL}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      return acceptAuth(await readResponse<AuthResponse>(response));
    },
    [acceptAuth],
  );

  const login = useCallback(
    (email: string, password: string) =>
      authenticate('/auth/login', { email, password }),
    [authenticate],
  );

  const signup = useCallback(
    (details: Record<string, unknown>) => authenticate('/auth/signup', details),
    [authenticate],
  );

  const requestOtp = useCallback(async (phone: string) => {
    const response = await fetch(`${API_URL}/auth/otp/request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone }),
    });
    return readResponse<{ devCode?: string }>(response);
  }, []);

  const verifyOtp = useCallback(
    (phone: string, code: string) =>
      authenticate('/auth/otp/verify', { phone, code }),
    [authenticate],
  );

  const loginWithGoogle = useCallback(
    (idToken: string) => authenticate('/auth/google', { idToken }),
    [authenticate],
  );

  const logout = useCallback(async () => {
    try {
      if (refreshToken.current) {
        await fetch(`${API_URL}/auth/logout`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken: refreshToken.current }),
        });
      }
    } finally {
      setAccessToken(null);
      refreshToken.current = null;
      setUser(null);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      accessToken,
      isAuthenticated: Boolean(user && accessToken),
      isLoading,
      login,
      signup,
      requestOtp,
      verifyOtp,
      loginWithGoogle,
      logout,
      apiFetch,
    }),
    [
      user,
      accessToken,
      isLoading,
      login,
      signup,
      requestOtp,
      verifyOtp,
      loginWithGoogle,
      logout,
      apiFetch,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
