export const parentChildren = [
  {
    id: "yassine",
    name: "Yassine",
    grade: 4,
    status: "atSchool",
    image: "/images/dashboard/yassine.webp",
    color: "bg-[#eff5d9]",
    avatar: "bg-[#dceba2]",
  },
  {
    id: "salma",
    name: "Salma",
    grade: 1,
    status: "onBus",
    image: "/images/dashboard/salma.webp",
    color: "bg-[#fdf0e8]",
    avatar: "bg-[#ffdfb0]",
  },
] as const;

export const parentUpdates = [
  { id: "arrived", time: "08:02", tone: "green" },
  { id: "boarding", time: "07:56", tone: "orange" },
  { id: "homework", time: "yesterday", tone: "purple" },
] as const;

export const parentAcademics = {
  yassine: [
    { subject: "math", score: 94 },
    { subject: "arabic", score: 90 },
  ],
  salma: [
    { subject: "math", score: 85 },
    { subject: "arabic", score: 94 },
  ],
} as const;

export const parentEvents = [
  { id: "meeting", day: 2, tone: "green" },
  { id: "exam", day: 5, tone: "orange" },
  { id: "trip", day: 10, tone: "purple" },
] as const;
