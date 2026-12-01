export type LocalText = {
    en: string;
    ar: string;
};
export const local = (en: string, ar: string): LocalText => ({ en, ar });
export type SchoolStatus = "active" | "suspended";
export type ApplicationStatus = "pending" | "approved" | "rejected";
export type ReviewStatus = "open" | "inReview" | "resolved";
export type Plan = "starter" | "growth" | "premium";
export type Role = "parent" | "teacher" | "student" | "schoolAdmin" | "driver" | "attendant" | "superAdmin";
export type School = {
    id: string;
    name: LocalText;
    city: LocalText;
    representative: LocalText;
    email: string;
    students: number;
    staff: number;
    status: SchoolStatus;
    plan: Plan;
};
export type Application = Omit<School, "status"> & {
    status: ApplicationStatus;
    date: string;
};
export type Account = {
    id: string;
    name: LocalText;
    email: string;
    role: Role;
    schoolId: string | null;
    status: SchoolStatus;
};
export type Review = {
    id: string;
    schoolId: string;
    subject: LocalText;
    detail: LocalText;
    priority: "high" | "medium" | "low";
    status: ReviewStatus;
    date: string;
};
export type EventKey = "eventApproved" | "eventRejected" | "eventSchool" | "eventUser" | "eventPlan" | "eventSupport" | "eventIncident" | "eventSettings" | "eventInitial";
export type Activity = {
    id: string;
    event: EventKey;
    target: string;
    date: string;
};
export type Settings = {
    name: string;
    emailAlerts: boolean;
    weeklyDigest: boolean;
};
export type AdminState = {
    schools: School[];
    applications: Application[];
    users: Account[];
    support: Review[];
    incidents: Review[];
    activity: Activity[];
    unread: string[];
    settings: Settings;
};
export const plans: {
    id: Plan;
    price: number;
    description: string;
}[] = [{ id: "starter", price: 299, description: "starterDesc" }, { id: "growth", price: 599, description: "growthPlanDesc" }, { id: "premium", price: 999, description: "premiumDesc" }];
export const roles: Role[] = ["parent", "teacher", "student", "schoolAdmin", "driver", "attendant", "superAdmin"];
export const notices = [{ id: "n1", key: "noticeApplications", href: "/admin/applications" }, { id: "n2", key: "noticeSupport", href: "/admin/support" }, { id: "n3", key: "noticeIncident", href: "/admin/incidents" }] as const;
const rabat = local("Rabat", "الرباط"), casa = local("Casablanca", "الدار البيضاء"), marrakech = local("Marrakech", "مراكش"), tangier = local("Tangier", "طنجة"), agadir = local("Agadir", "أكادير");
const schools: School[] = [
    { id: "SCH-01", name: local("Al Manar School", "مدرسة المنار"), city: rabat, representative: local("Karim Alaoui", "كريم العلوي"), email: "admin@almanar.example", students: 1248, staff: 68, status: "active", plan: "growth" },
    { id: "SCH-02", name: local("Al Amal School", "مدرسة الأمل"), city: casa, representative: local("Nadia Benali", "نادية بنعلي"), email: "admin@alamal.example", students: 540, staff: 32, status: "active", plan: "premium" },
    { id: "SCH-03", name: local("Al Qods Academy", "أكاديمية القدس"), city: marrakech, representative: local("Omar Idrissi", "عمر الإدريسي"), email: "admin@alqods.example", students: 320, staff: 21, status: "active", plan: "starter" },
    { id: "SCH-04", name: local("Al Nour School", "مدرسة النور"), city: casa, representative: local("Sara Bennis", "سارة بنيس"), email: "admin@alnour.example", students: 260, staff: 18, status: "suspended", plan: "starter" }
];
const applications: Application[] = [
    { id: "APP-01", name: local("Atlas Academy", "أكاديمية الأطلس"), city: tangier, representative: local("Amine Mansouri", "أمين المنصوري"), email: "contact@atlas.example", students: 420, staff: 25, status: "pending", plan: "growth", date: "2026-11-29" },
    { id: "APP-02", name: local("Al Wifaq School", "مدرسة الوفاق"), city: agadir, representative: local("Hind Saidi", "هند السعيدي"), email: "contact@alwifaq.example", students: 180, staff: 14, status: "pending", plan: "starter", date: "2026-11-28" },
    { id: "APP-03", name: local("Al Fath Academy", "أكاديمية الفتح"), city: rabat, representative: local("Youssef Amrani", "يوسف العمراني"), email: "contact@alfath.example", students: 600, staff: 38, status: "pending", plan: "premium", date: "2026-11-27" }
];
const users: Account[] = [
    { id: "USR-01", name: local("Karim Alaoui", "كريم العلوي"), email: "karim@example.test", role: "schoolAdmin", schoolId: "SCH-01", status: "active" },
    { id: "USR-02", name: local("Manal El Amrani", "منال العمراني"), email: "manal@example.test", role: "teacher", schoolId: "SCH-01", status: "active" },
    { id: "USR-03", name: local("Nadia Benali", "نادية بنعلي"), email: "nadia@example.test", role: "parent", schoolId: null, status: "active" },
    { id: "USR-04", name: local("Sample student 01", "تلميذ تجريبي 01"), email: "student01@example.test", role: "student", schoolId: "SCH-01", status: "active" },
    { id: "USR-05", name: local("Karim Bennis", "كريم بنيس"), email: "driver@example.test", role: "driver", schoolId: "SCH-01", status: "active" },
    { id: "USR-06", name: local("Fatima Zahra", "فاطمة الزهراء"), email: "attendant@example.test", role: "attendant", schoolId: "SCH-01", status: "active" },
    { id: "USR-07", name: local("Omar Idrissi", "عمر الإدريسي"), email: "omar@example.test", role: "teacher", schoolId: "SCH-03", status: "suspended" },
    { id: "USR-08", name: local("Demo administrator", "مدير تجريبي"), email: "admin@example.test", role: "superAdmin", schoolId: null, status: "active" }
];
const support: Review[] = [
    { id: "SUP-01", schoolId: "SCH-01", subject: local("Invitation access question", "استفسار حول الوصول إلى الدعوات"), detail: local("The school needs guidance on the invitation workflow.", "تحتاج المؤسسة إلى إرشادات حول إجراءات الدعوة."), priority: "medium", status: "open", date: "2026-11-29" },
    { id: "SUP-02", schoolId: "SCH-02", subject: local("Timetable display issue", "مشكلة في عرض الجدول"), detail: local("A sample timetable is not displayed as expected.", "لا يظهر جدول الحصص التجريبي كما هو متوقع."), priority: "low", status: "inReview", date: "2026-11-28" },
    { id: "SUP-03", schoolId: "SCH-03", subject: local("Language configuration", "إعدادات اللغة"), detail: local("A school requests help with Arabic display preferences.", "تطلب مؤسسة المساعدة في تفضيلات العرض باللغة العربية."), priority: "low", status: "resolved", date: "2026-11-26" }
];
const incidents: Review[] = [
    { id: "INC-01", schoolId: "SCH-01", subject: local("Sample transport delay", "تأخر نقل تجريبي"), detail: local("Bus B-03 reported a simulated delay. Review the school's recorded follow-up.", "أبلغت الحافلة B-03 عن تأخر تجريبي. راجع متابعة المؤسسة المسجلة."), priority: "medium", status: "open", date: "2026-11-29" },
    { id: "INC-02", schoolId: "SCH-02", subject: local("Passenger record discrepancy", "اختلاف في سجل الركاب"), detail: local("A fictional passenger record needs reconciliation by authorized school staff.", "يحتاج سجل ركاب افتراضي إلى مراجعة الموظفين المصرح لهم."), priority: "high", status: "inReview", date: "2026-11-28" }
];
export const initialState: AdminState = { schools, applications, users, support, incidents, activity: [{ id: "initial", event: "eventInitial", target: "Wladi", date: "2026-11-29T09:00:00Z" }], unread: notices.map(n => n.id), settings: { name: "", emailAlerts: true, weeklyDigest: false } };
export function metrics(s: AdminState) { return { totalSchools: s.schools.length, activeSchools: s.schools.filter(x => x.status === "active").length, totalUsers: s.users.length, pendingApplications: s.applications.filter(x => x.status === "pending").length, openSupport: s.support.filter(x => x.status !== "resolved").length, openIncidents: s.incidents.filter(x => x.status !== "resolved").length, registeredStudents: s.schools.reduce((sum, x) => sum + x.students, 0), amount: s.schools.filter(x => x.status === "active").reduce((sum, x) => sum + (plans.find(p => p.id === x.plan)?.price ?? 0), 0) }; }
export type Command = {
    type: "application";
    id: string;
    status: "approved" | "rejected";
} | {
    type: "school" | "user";
    id: string;
    status: SchoolStatus;
} | {
    type: "support" | "incidents";
    id: string;
    status: ReviewStatus;
} | {
    type: "plan";
    id: string;
    plan: Plan;
} | {
    type: "settings";
    settings: Settings;
};
export type AdminAction = {
    command: Command;
    at: string;
    eventId: string;
} | {
    read: string;
} | {
    readAll: true;
};
export function adminReducer(s: AdminState, a: AdminAction): AdminState {
    if ("read" in a)
        return { ...s, unread: s.unread.filter(id => id !== a.read) };
    if ("readAll" in a)
        return { ...s, unread: [] };
    const c = a.command;
    const logged = (next: AdminState, event: EventKey, target: string): AdminState => ({ ...next, activity: [{ id: a.eventId, event, target, date: a.at }, ...s.activity] });
    switch (c.type) {
        case "application": {
            const app = s.applications.find(x => x.id === c.id);
            if (!app || app.status !== "pending")
                return s;
            const record = { name: app.name, city: app.city, representative: app.representative, email: app.email, students: app.students, staff: app.staff, plan: app.plan };
            const schoolId = `SCH-${app.id}`;
            if (c.status === "approved" && s.schools.some(x => x.id === schoolId))
                return s;
            return logged({ ...s, applications: s.applications.map(x => x.id === c.id ? { ...x, status: c.status } : x), schools: c.status === "approved" ? [...s.schools, { ...record, id: schoolId, status: "active" }] : s.schools }, c.status === "approved" ? "eventApproved" : "eventRejected", c.id);
        }
        case "school": {
            const row = s.schools.find(x => x.id === c.id);
            if (!row || row.status === c.status)
                return s;
            return logged({ ...s, schools: s.schools.map(x => x.id === c.id ? { ...x, status: c.status } : x) }, "eventSchool", c.id);
        }
        case "user": {
            const row = s.users.find(x => x.id === c.id);
            if (!row || row.role === "superAdmin" || row.status === c.status)
                return s;
            return logged({ ...s, users: s.users.map(x => x.id === c.id ? { ...x, status: c.status } : x) }, "eventUser", c.id);
        }
        case "plan": {
            const row = s.schools.find(x => x.id === c.id);
            if (!row || row.plan === c.plan || !plans.some(p => p.id === c.plan))
                return s;
            return logged({ ...s, schools: s.schools.map(x => x.id === c.id ? { ...x, plan: c.plan } : x) }, "eventPlan", c.id);
        }
        case "support":
        case "incidents": {
            const row = s[c.type].find(x => x.id === c.id);
            if (!row || row.status === c.status)
                return s;
            return logged({ ...s, [c.type]: s[c.type].map(x => x.id === c.id ? { ...x, status: c.status } : x) }, c.type === "support" ? "eventSupport" : "eventIncident", c.id);
        }
        case "settings": return logged({ ...s, settings: c.settings }, "eventSettings", "Wladi");
    }
}
