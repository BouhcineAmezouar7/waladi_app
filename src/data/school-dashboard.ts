export type FieldKind =
  | "text"
  | "email"
  | "tel"
  | "number"
  | "date"
  | "time"
  | "textarea"
  | "select";
export type SchoolField = { key: string; kind?: FieldKind; options?: string[] };
export type SchoolRecord = { id: string; [key: string]: string };
export type SchoolConfig = { fields: SchoolField[]; rows: SchoolRecord[] };
export const schoolConfigs = {
  students: {
    fields: [
      {
        key: "name",
      },
      {
        key: "class",
        kind: "select",
        options: ["@grade1", "@grade2", "@grade3", "@grade4", "@grade5"],
      },
      {
        key: "email",
        kind: "email",
      },
      {
        key: "status",
        kind: "select",
        options: ["@active", "@pending", "@inactive"],
      },
    ],
    rows: [
      {
        name: "@yassine",
        class: "@grade4",
        email: "yassine@example.ma",
        status: "@active",
        id: "students-1",
      },
      {
        name: "@salma",
        class: "@grade1",
        email: "salma@example.ma",
        status: "@active",
        id: "students-2",
      },
      {
        name: "@adam",
        class: "@grade5",
        email: "adam@example.ma",
        status: "@pending",
        id: "students-3",
      },
      {
        name: "@lina",
        class: "@grade2",
        email: "lina@example.ma",
        status: "@active",
        id: "students-4",
      },
    ],
  },
  parents: {
    fields: [
      {
        key: "name",
      },
      {
        key: "email",
        kind: "email",
      },
      {
        key: "phone",
        kind: "tel",
      },
      {
        key: "student",
      },
      {
        key: "status",
        kind: "select",
        options: ["@active", "@pending", "@inactive"],
      },
    ],
    rows: [
      {
        name: "@amina",
        email: "amina@example.ma",
        phone: "+212 600 000 001",
        student: "@yassine",
        status: "@active",
        id: "parents-1",
      },
      {
        name: "@karim",
        email: "karim@example.ma",
        phone: "+212 600 000 002",
        student: "@salma",
        status: "@active",
        id: "parents-2",
      },
    ],
  },
  teachers: {
    fields: [
      {
        key: "name",
      },
      {
        key: "subject",
        kind: "select",
        options: ["@math", "@arabic", "@science", "@french"],
      },
      {
        key: "email",
        kind: "email",
      },
      {
        key: "status",
        kind: "select",
        options: ["@active", "@pending", "@inactive"],
      },
    ],
    rows: [
      {
        name: "@manal",
        subject: "@math",
        email: "manal@example.ma",
        status: "@active",
        id: "teachers-1",
      },
      {
        name: "@omar",
        subject: "@arabic",
        email: "omar@example.ma",
        status: "@active",
        id: "teachers-2",
      },
      {
        name: "@sara",
        subject: "@science",
        email: "sara@example.ma",
        status: "@active",
        id: "teachers-3",
      },
    ],
  },
  staff: {
    fields: [
      {
        key: "name",
      },
      {
        key: "role",
      },
      {
        key: "email",
        kind: "email",
      },
      {
        key: "status",
        kind: "select",
        options: ["@active", "@pending", "@inactive"],
      },
    ],
    rows: [
      {
        name: "@nora",
        role: "@admin",
        email: "nora@example.ma",
        status: "@active",
        id: "staff-1",
      },
      {
        name: "@hamza",
        role: "@attendant",
        email: "hamza@example.ma",
        status: "@active",
        id: "staff-2",
      },
    ],
  },
  classes: {
    fields: [
      {
        key: "name",
      },
      {
        key: "count",
        kind: "number",
      },
      {
        key: "teacher",
      },
      {
        key: "rate",
        kind: "number",
      },
    ],
    rows: [
      {
        name: "@grade1",
        count: "124",
        teacher: "@manal",
        rate: "95",
        id: "classes-1",
      },
      {
        name: "@grade2",
        count: "118",
        teacher: "@omar",
        rate: "94",
        id: "classes-2",
      },
      {
        name: "@grade3",
        count: "126",
        teacher: "@sara",
        rate: "93",
        id: "classes-3",
      },
      {
        name: "@grade4",
        count: "122",
        teacher: "@manal",
        rate: "95",
        id: "classes-4",
      },
      {
        name: "@grade5",
        count: "120",
        teacher: "@omar",
        rate: "92",
        id: "classes-5",
      },
    ],
  },
  subjects: {
    fields: [
      {
        key: "name",
      },
      {
        key: "class",
        kind: "select",
        options: ["@grade1", "@grade2", "@grade3", "@grade4", "@grade5"],
      },
      {
        key: "teacher",
      },
    ],
    rows: [
      {
        name: "@math",
        class: "@grade4",
        teacher: "@manal",
        id: "subjects-1",
      },
      {
        name: "@arabic",
        class: "@grade4",
        teacher: "@omar",
        id: "subjects-2",
      },
      {
        name: "@science",
        class: "@grade4",
        teacher: "@sara",
        id: "subjects-3",
      },
      {
        name: "@french",
        class: "@grade4",
        teacher: "@omar",
        id: "subjects-4",
      },
    ],
  },
  years: {
    fields: [
      {
        key: "name",
      },
      {
        key: "start",
        kind: "date",
      },
      {
        key: "end",
        kind: "date",
      },
      {
        key: "status",
        kind: "select",
        options: ["@active", "@pending", "@inactive"],
      },
    ],
    rows: [
      {
        name: "2026–2027",
        start: "2026-09-07",
        end: "2027-06-30",
        status: "@active",
        id: "years-1",
      },
      {
        name: "2025–2026",
        start: "2025-09-08",
        end: "2026-06-30",
        status: "@inactive",
        id: "years-2",
      },
    ],
  },
  academics: {
    fields: [
      {
        key: "student",
      },
      {
        key: "subject",
        kind: "select",
        options: ["@math", "@arabic", "@science", "@french"],
      },
      {
        key: "type",
        kind: "select",
        options: ["@exam", "@quiz"],
      },
      {
        key: "score",
        kind: "number",
      },
      {
        key: "dateLabel",
        kind: "date",
      },
    ],
    rows: [
      {
        student: "@yassine",
        subject: "@math",
        type: "@exam",
        score: "18.4",
        dateLabel: "2026-11-25",
        id: "academics-1",
      },
      {
        student: "@salma",
        subject: "@arabic",
        type: "@quiz",
        score: "17.4",
        dateLabel: "2026-11-26",
        id: "academics-2",
      },
      {
        student: "@adam",
        subject: "@science",
        type: "@exam",
        score: "16",
        dateLabel: "2026-11-27",
        id: "academics-3",
      },
    ],
  },
  homework: {
    fields: [
      { key: "class", kind: "select", options: ["@grade1", "@grade2", "@grade3", "@grade4", "@grade5"] },
      { key: "subject", kind: "select", options: ["@math", "@arabic", "@science", "@french"] },
      { key: "title" },
      { key: "description", kind: "textarea" },
      { key: "deadline", kind: "date" },
      { key: "status", kind: "select", options: ["@draft", "@published"] },
    ],
    rows: [
      { id: "homework-1", class: "@grade4", subject: "@math", title: "@mathExercise", description: "@mathDetail", deadline: "2026-12-08", status: "@published" },
    ],
  },
  exams: {
    fields: [
      { key: "class", kind: "select", options: ["@grade1", "@grade2", "@grade3", "@grade4", "@grade5"] },
      { key: "subject", kind: "select", options: ["@math", "@arabic", "@science", "@french"] },
      { key: "title" },
      { key: "description", kind: "textarea" },
      { key: "dateLabel", kind: "date" },
      { key: "time", kind: "time" },
      { key: "status", kind: "select", options: ["@draft", "@published"] },
    ],
    rows: [
      { id: "exams-1", class: "@grade4", subject: "@science", title: "@scienceExam", description: "@examTitle", dateLabel: "2026-12-12", time: "10:00", status: "@published" },
    ],
  },
  timetables: {
    fields: [
      {
        key: "class",
        kind: "select",
        options: ["@grade1", "@grade2", "@grade3", "@grade4", "@grade5"],
      },
      {
        key: "day",
        kind: "select",
        options: ["@mon", "@tue", "@wed", "@thu", "@fri"],
      },
      {
        key: "time",
        kind: "time",
      },
      {
        key: "subject",
        kind: "select",
        options: ["@math", "@arabic", "@science", "@french"],
      },
      {
        key: "teacher",
      },
      {
        key: "room",
      },
    ],
    rows: [
      {
        class: "@grade4",
        day: "@mon",
        time: "08:30",
        subject: "@math",
        teacher: "@manal",
        room: "A-04",
        id: "timetables-1",
      },
      {
        class: "@grade4",
        day: "@mon",
        time: "10:00",
        subject: "@arabic",
        teacher: "@omar",
        room: "A-04",
        id: "timetables-2",
      },
      {
        class: "@grade1",
        day: "@tue",
        time: "09:00",
        subject: "@science",
        teacher: "@sara",
        room: "A-01",
        id: "timetables-3",
      },
    ],
  },
  buses: {
    fields: [
      {
        key: "name",
      },
      {
        key: "plate",
      },
      {
        key: "capacity",
        kind: "number",
      },
      {
        key: "driver",
      },
      {
        key: "status",
        kind: "select",
        options: ["@onRoute", "@parked", "@maintenance"],
      },
    ],
    rows: [
      {
        name: "B-01",
        plate: "DEMO-001",
        capacity: "40",
        driver: "@hassan",
        status: "@onRoute",
        id: "buses-1",
      },
      {
        name: "B-02",
        plate: "DEMO-002",
        capacity: "35",
        driver: "@hamza",
        status: "@onRoute",
        id: "buses-2",
      },
      {
        name: "B-03",
        plate: "DEMO-003",
        capacity: "24",
        driver: "@hassan",
        status: "@onRoute",
        id: "buses-3",
      },
    ],
  },
  transportStaff: {
    fields: [
      {
        key: "name",
      },
      {
        key: "role",
        kind: "select",
        options: ["@driver", "@attendant"],
      },
      {
        key: "bus",
      },
      {
        key: "status",
        kind: "select",
        options: ["@active", "@pending", "@inactive"],
      },
    ],
    rows: [
      {
        name: "@hassan",
        role: "@driver",
        bus: "B-01",
        status: "@active",
        id: "transportStaff-1",
      },
      {
        name: "@hamza",
        role: "@driver",
        bus: "B-02",
        status: "@active",
        id: "transportStaff-2",
      },
      {
        name: "@fatima",
        role: "@attendant",
        bus: "B-01",
        status: "@active",
        id: "transportStaff-3",
      },
    ],
  },
  routes: {
    fields: [
      {
        key: "name",
      },
      {
        key: "bus",
      },
      {
        key: "stop",
      },
      {
        key: "time",
        kind: "time",
      },
      {
        key: "status",
        kind: "select",
        options: ["@active", "@pending", "@inactive"],
      },
    ],
    rows: [
      {
        name: "R-01",
        bus: "B-01",
        stop: "@agdal",
        time: "07:30",
        status: "@active",
        id: "routes-1",
      },
      {
        name: "R-02",
        bus: "B-03",
        stop: "@hayRiad",
        time: "07:40",
        status: "@active",
        id: "routes-2",
      },
      {
        name: "R-03",
        bus: "B-02",
        stop: "@youssoufia",
        time: "07:35",
        status: "@inactive",
        id: "routes-3",
      },
    ],
  },
  announcements: {
    fields: [
      {
        key: "title",
      },
      {
        key: "body",
        kind: "textarea",
      },
      {
        key: "audience",
        kind: "select",
        options: ["@parents", "@teachers", "@everyone"],
      },
      {
        key: "status",
        kind: "select",
        options: ["@draft", "@published"],
      },
    ],
    rows: [
      {
        title: "@welcome",
        body: "@welcomeBody",
        audience: "@everyone",
        status: "@published",
        id: "announcements-1",
      },
      {
        title: "@trip",
        body: "@tripBody",
        audience: "@parents",
        status: "@draft",
        id: "announcements-2",
      },
    ],
  },
  calendar: {
    fields: [
      {
        key: "title",
      },
      {
        key: "dateLabel",
        kind: "date",
      },
      {
        key: "time",
        kind: "time",
      },
      {
        key: "status",
        kind: "select",
        options: ["@upcoming", "@inProgress", "@completed"],
      },
    ],
    rows: [
      {
        title: "@meeting",
        dateLabel: "2026-11-30",
        time: "09:00",
        status: "@inProgress",
        id: "calendar-1",
      },
      {
        title: "@mathExam",
        dateLabel: "2026-11-30",
        time: "13:30",
        status: "@upcoming",
        id: "calendar-2",
      },
      {
        title: "@assembly",
        dateLabel: "2026-11-30",
        time: "15:00",
        status: "@upcoming",
        id: "calendar-3",
      },
      {
        title: "@trip",
        dateLabel: "2026-12-10",
        time: "09:00",
        status: "@upcoming",
        id: "calendar-4",
      },
    ],
  },
  invitations: {
    fields: [
      {
        key: "email",
        kind: "email",
      },
      {
        key: "role",
        kind: "select",
        options: ["@teacher", "@driver", "@attendant", "@admin"],
      },
      {
        key: "status",
        kind: "select",
        options: ["@pending", "@sent", "@expired"],
      },
    ],
    rows: [
      {
        email: "teacher@example.ma",
        role: "@teacher",
        status: "@pending",
        id: "invitations-1",
      },
      {
        email: "driver@example.ma",
        role: "@driver",
        status: "@sent",
        id: "invitations-2",
      },
    ],
  },
  requests: {
    fields: [
      {
        key: "title",
      },
      {
        key: "name",
      },
      {
        key: "dateLabel",
        kind: "date",
      },
      {
        key: "status",
        kind: "select",
        options: ["@pending", "@approved", "@rejected"],
      },
    ],
    rows: [
      {
        title: "@newEnrollment",
        name: "@yassine",
        dateLabel: "2026-11-30",
        status: "@pending",
        id: "requests-1",
      },
      {
        title: "@leaveRequest",
        name: "@manal",
        dateLabel: "2026-11-30",
        status: "@pending",
        id: "requests-2",
      },
      {
        title: "@busRequest",
        name: "B-03",
        dateLabel: "2026-11-30",
        status: "@pending",
        id: "requests-3",
      },
    ],
  },
} satisfies Record<string, SchoolConfig>;
export type SchoolModule = keyof typeof schoolConfigs;
export const schoolModules = Object.keys(schoolConfigs) as SchoolModule[];
export const initialSchoolRecords = Object.fromEntries(
  schoolModules.map((key) => [key, schoolConfigs[key].rows]),
) as unknown as Record<SchoolModule, SchoolRecord[]>;
export const initialThreads = [
  { id: "1", name: "@amina", messages: [{ text: "@message1", mine: false }] },
  { id: "2", name: "@manal", messages: [{ text: "@message2", mine: false }] },
  { id: "3", name: "@hassan", messages: [{ text: "@message3", mine: false }] },
];
export const attendanceDays = ["mon", "tue", "wed", "thu", "fri"] as const;
