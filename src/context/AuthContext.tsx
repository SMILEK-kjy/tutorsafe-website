import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { User, UserRole } from "../types";
import { getCurrentUser, getUsers, saveUsers, setCurrentUser } from "../utils/storage";

interface AuthContextValue {
  user: User | null;
  login: (email: string) => User;
  register: (payload: Omit<User, "id">) => User;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const makeId = () => `user-${Date.now()}-${Math.random().toString(16).slice(2)}`;

const nicknameFromEmail = (email: string) => email.split("@")[0] || "TutorSafe 用户";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => getCurrentUser());

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      login: (email: string) => {
        const users = getUsers();
        const existing = users.find((item) => item.email === email);
        const next =
          existing ??
          ({
            id: makeId(),
            nickname: nicknameFromEmail(email),
            email,
            role: "了解行情" as UserRole
          } satisfies User);
        if (!existing) saveUsers([next, ...users]);
        setCurrentUser(next);
        setUser(next);
        return next;
      },
      register: (payload) => {
        const users = getUsers();
        const next = { ...payload, id: makeId() };
        saveUsers([next, ...users.filter((item) => item.email !== payload.email)]);
        setCurrentUser(next);
        setUser(next);
        return next;
      },
      logout: () => {
        setCurrentUser(null);
        setUser(null);
      }
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
