import { z } from "zod";

type Message = (key: "required" | "email" | "password" | "match" | "terms" | "code") => string;

export const loginSchema = (m: Message) => z.object({
  identifier: z.string().min(1, m("required")),
  password: z.string().min(8, m("password")),
  remember: z.boolean().optional(),
});

export const parentRegisterSchema = (m: Message) => z.object({
  firstName: z.string().min(2, m("required")),
  lastName: z.string().min(2, m("required")),
  email: z.email(m("email")),
  phone: z.string().min(9, m("required")),
  password: z.string().min(8, m("password")),
  confirmPassword: z.string().min(8, m("password")),
  accepted: z.boolean().refine(Boolean, m("terms")),
}).refine((values) => values.password === values.confirmPassword, { path: ["confirmPassword"], message: m("match") });

export const activationSchema = (m: Message) => z.object({
  username: z.string().min(3, m("required")),
  accessCode: z.string().min(6, m("code")),
  password: z.string().min(8, m("password")),
  confirmPassword: z.string().min(8, m("password")),
}).refine((values) => values.password === values.confirmPassword, { path: ["confirmPassword"], message: m("match") });

export const emailSchema = (m: Message) => z.object({ email: z.email(m("email")) });

export const resetSchema = (m: Message) => z.object({
  password: z.string().min(8, m("password")),
  confirmPassword: z.string().min(8, m("password")),
}).refine((values) => values.password === values.confirmPassword, { path: ["confirmPassword"], message: m("match") });

export const linkChildSchema = (m: Message) => z.object({
  code: z.string().min(6, m("code")),
  relationship: z.string().min(1, m("required")),
});

export const invitationSchema = (m: Message) => z.object({
  fullName: z.string().min(2, m("required")),
  email: z.email(m("email")),
  password: z.string().min(8, m("password")),
  confirmPassword: z.string().min(8, m("password")),
}).refine((values) => values.password === values.confirmPassword, { path: ["confirmPassword"], message: m("match") });

export const schoolSchema = (m: Message) => z.object({
  schoolName: z.string().min(2, m("required")),
  schoolType: z.string().min(1, m("required")),
  city: z.string().min(2, m("required")),
  representativeName: z.string().min(2, m("required")),
  workEmail: z.email(m("email")),
  phone: z.string().min(9, m("required")),
  studentCount: z.string().min(1, m("required")),
  transportNeeded: z.boolean(),
  message: z.string(),
  accepted: z.boolean().refine(Boolean, m("terms")),
});
