export type ServiceArtType = "bus" | "family" | "chart" | "chat" | "book";
export interface ServiceItem {
  title: string;
  text: string;
  art: ServiceArtType;
}
export interface FAQItem {
  question: string;
  answer: string;
}
export type AvatarColor = "orange" | "lime" | "yellow";
export interface FamilyChild {
  name: string;
  school: string;
  grade: string;
  status: string;
  color: AvatarColor;
}
export interface SubjectProgress {
  name: string;
  score: number;
  color: string;
}
export interface CommunicationItem {
  label: string;
  title: string;
  text: string;
  tone: "peach" | "lavender" | "lime";
}
export interface LearningFeature {
  title: string;
  text: string;
  planned?: boolean;
}
