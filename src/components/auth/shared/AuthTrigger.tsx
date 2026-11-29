"use client";

import type { ButtonHTMLAttributes } from "react";
import type { AuthIntent } from "@/types/auth";
import { useAuthModal } from "../modal/AuthModalProvider";

interface AuthTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> { intent?: AuthIntent }

export function AuthTrigger({ intent = "login", onClick, ...props }: AuthTriggerProps) {
  const { openAuth } = useAuthModal();
  return <button type="button" onClick={(event) => { onClick?.(event); if (!event.defaultPrevented) openAuth(intent); }} {...props} />;
}
