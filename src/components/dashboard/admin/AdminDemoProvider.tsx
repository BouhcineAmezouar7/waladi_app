"use client";
import { createContext, useContext, useReducer, type ReactNode } from "react";
import { adminReducer, initialState, type AdminState, type Command } from "@/data/admin-dashboard";
type ContextValue = {
    state: AdminState;
    run: (command: Command) => void;
    read: (id: string) => void;
    readAll: () => void;
};
const Context = createContext<ContextValue | null>(null);
export function AdminDemoProvider({ children }: {
    children: ReactNode;
}) {
    const [state, dispatch] = useReducer(adminReducer, initialState);
    const run = (command: Command) => dispatch({ command, at: new Date().toISOString(), eventId: crypto.randomUUID() });
    return <Context.Provider value={{ state, run, read: id => dispatch({ read: id }), readAll: () => dispatch({ readAll: true }) }}>{children}</Context.Provider>;
}
export function useAdminDemo() { const value = useContext(Context); if (!value)
    throw new Error("AdminDemoProvider required"); return value; }
