import type {
  FAQItem,
  FamilyChild,
  FooterGroup,
  JourneyStep,
  LearningFeature,
  NavigationItem,
  SchoolDayEvent,
  ServiceItem,
  SubjectProgress,
  CommunicationItem,
} from "@/types/landing";

export const navigation: NavigationItem[] = [
  { label: "Home", id: "top" },
  { label: "Features", id: "features" },
  { label: "For Parents", id: "parents" },
  { label: "For Schools", id: "schools" },
  { label: "Contact", id: "contact" },
];

export const services: ServiceItem[] = [
  {
    title: "Live Bus Tracking",
    text: "Know where the school bus is, when it will arrive, and when boarding is confirmed.",
    art: "bus",
  },
  {
    title: "Family Dashboard",
    text: "Every child, participating school, update, and reminder in one calm place.",
    art: "family",
  },
  {
    title: "Academic Progress",
    text: "See grades, homework, teacher feedback, and attendance at a glance.",
    art: "chart",
  },
  {
    title: "School Communication",
    text: "Receive meaningful updates, announcements, events, and messages.",
    art: "chat",
  },
  {
    title: "Homework & Learning",
    text: "Keep up with assignments, practice activities, and learning resources.",
    art: "book",
  },
];

export const familyChildren: FamilyChild[] = [
  {
    name: "Yassine",
    school: "Atlas Academy",
    grade: "Grade 4",
    status: "Bus · 8 min",
    color: "lime",
  },
  {
    name: "Salma",
    school: "École Al Amal",
    grade: "Grade 1",
    status: "In class",
    color: "yellow",
  },
  {
    name: "Aya",
    school: "Atlas Academy",
    grade: "Grade 6",
    status: "Homework · 2",
    color: "orange",
  },
];

export const subjects: SubjectProgress[] = [
  { name: "Mathematics", score: 92, color: "#FF7900" },
  { name: "French", score: 84, color: "#2E9FD6" },
  { name: "Science", score: 88, color: "#7CBF1A" },
];

export const journeySteps: JourneyStep[] = [
  {
    number: "01",
    title: "Create your family account.",
    description: "A simple, private place to begin.",
  },
  {
    number: "02",
    title: "Connect children and schools.",
    description: "Link each child to a participating school.",
  },
  {
    number: "03",
    title: "Follow their school journey.",
    description: "Transport, learning, and updates together.",
  },
];

export const schoolDayEvents: SchoolDayEvent[] = [
  { time: "07:30", title: "Bus approaching", detail: "An arrival estimate appears for the family.", tone: "lime", icon: "bus" },
  { time: "07:45", title: "Boarding update", detail: "A transport event confirms boarding.", tone: "orange", icon: "board" },
  { time: "08:00", title: "Arrives at school", detail: "The morning route reaches school.", tone: "blue", icon: "school" },
  { time: "10:30", title: "Classroom activities", detail: "School-day information stays organized.", tone: "lavender", icon: "class" },
  { time: "12:30", title: "Academic update", detail: "A result or teacher note is shared.", tone: "peach", icon: "progress" },
  { time: "16:30", title: "Bus departure", detail: "The return route begins after school.", tone: "orange", icon: "bus" },
  { time: "17:00", title: "Drop-off update", detail: "The day closes with a transport event.", tone: "lime", icon: "home" },
];

export const communicationItems: CommunicationItem[] = [
  { label: "TEACHER FEEDBACK", title: "A bright week in science", text: "Yassine asked thoughtful questions and helped his group today.", tone: "lavender" },
  { label: "SCHOOL ANNOUNCEMENT", title: "Museum visit · Thursday", text: "Please remember a water bottle and the signed permission form.", tone: "peach" },
  { label: "PARENT NOTIFICATION", title: "New message received", text: "Updates from participating schools appear in one family space.", tone: "lime" },
];

export const learningFeatures: LearningFeature[] = [
  { title: "Homework tracking", text: "See assignments and due dates without digging through separate portals." },
  { title: "Learning resources", text: "Keep school-shared materials close to each child’s weekly plan." },
  { title: "Practice & exam prep", text: "Organize exercises and upcoming assessments in one clear view." },
  { title: "Personalized assistance", text: "Planned: age-appropriate guidance shaped around assigned learning.", planned: true },
];

export const faqs: FAQItem[] = [
  {
    question: "What is Wladi?",
    answer:
      "Wladi is a proposed school and family platform that brings transportation updates, academic information, attendance, homework, and school communication into one place.",
  },
  {
    question: "How does school bus tracking work?",
    answer:
      "Participating school buses share their route status with the platform. Parents can view the bus location, an estimated arrival time, and confirmed transport events. It tracks the bus—not a child's personal GPS location.",
  },
  {
    question: "Can I manage more than one child?",
    answer:
      "Yes. A verified parent account is designed to show multiple children in one family dashboard.",
  },
  {
    question: "Can my children attend different schools?",
    answer:
      "Yes, provided those schools participate in Wladi and the parent-child relationships are verified.",
  },
  {
    question: "How can a school join Wladi?",
    answer:
      "A school can contact the Wladi team to discuss its students, staff, transport routes, and communication needs.",
  },
  {
    question: "Who can access my children’s information?",
    answer:
      "Access is intended for verified parents and authorized school staff, according to their role. The final product should publish clear privacy and access policies before launch.",
  },
  {
    question: "What happens if the school bus loses its internet connection?",
    answer:
      "The app should show that live data is temporarily unavailable and display the last received update, rather than presenting an outdated position as live.",
  },
];

export const footerGroups: FooterGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Features", id: "features" },
      { label: "Bus Tracking", id: "parents" },
      { label: "Family Dashboard", id: "parents" },
      { label: "Academic Progress", id: "features" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "For Parents", id: "parents" },
      { label: "For Schools", id: "schools" },
      { label: "For Teachers", id: "schools" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", id: "top" },
      { label: "Contact", id: "contact" },
      { label: "Privacy Policy", id: "contact" },
      { label: "Terms of Service", id: "contact" },
    ],
  },
];

export const attendanceBars = [65, 78, 70, 88, 82, 93, 89];
