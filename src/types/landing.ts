export interface NavigationItem {
  label: string;
  id: string;
}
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
export interface JourneyStep {
  number: string;
  title: string;
  description: string;
}
export interface SchoolDayEvent {
  time: string;
  title: string;
  detail: string;
  tone: "orange" | "lime" | "blue" | "peach" | "lavender";
  icon: "bus" | "board" | "school" | "class" | "progress" | "home";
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
export interface FooterGroup {
  title: string;
  links: NavigationItem[];
}
