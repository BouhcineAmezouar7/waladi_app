"use client";

import {
  createContext,
  Suspense,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import type { AuthIntent } from "@/types/auth";
import { AuthRoleModal } from "./AuthRoleModal";

interface AuthModalContextValue {
  openAuth: (intent?: AuthIntent) => void;
  closeAuth: () => void;
}

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [intent, setIntent] = useState<AuthIntent | null>(null);
  const closeAuth = useCallback(() => setIntent(null), []);
  const value = useMemo(() => ({ openAuth: (next: AuthIntent = "login") => setIntent(next), closeAuth }), [closeAuth]);
  return (
    <AuthModalContext.Provider value={value}>
      {children}
      <Suspense fallback={null}>
        <AuthRoleModal intent={intent} onClose={closeAuth} />
      </Suspense>
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const value = useContext(AuthModalContext);
  if (!value) throw new Error("useAuthModal must be used inside AuthModalProvider");
  return value;
}
