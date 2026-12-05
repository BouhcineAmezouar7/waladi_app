import type { CalendarEvent, Exam, Homework, Notification, Student, StudentGuardian, TeacherAssignment } from "@/types/domain";

export const homeworkCalendarEvent = (schoolId: string, homework: Homework): CalendarEvent | null => homework.status === "PUBLISHED" ? { id: `calendar-homework-${homework.id}`, schoolId, kind: "HOMEWORK", title: homework.title, startsAt: homework.deadline, sourceId: homework.id, classId: homework.classId, status: "ACTIVE" } : null;
export const examCalendarEvent = (schoolId: string, exam: Exam): CalendarEvent | null => exam.status === "PUBLISHED" ? { id: `calendar-exam-${exam.id}`, schoolId, kind: "EXAM", title: exam.title, startsAt: exam.startsAt, sourceId: exam.id, classId: exam.classId, status: "ACTIVE" } : null;

export function teacherCanManage(teacherId: string, classId: string, subjectId: string, assignments: readonly TeacherAssignment[]): boolean {
  return assignments.some((assignment) => assignment.teacherId === teacherId && assignment.classId === classId && assignment.subjectId === subjectId);
}

export function visibleStudentIds(guardianId: string, links: readonly StudentGuardian[], students: readonly Student[]): string[] {
  const active = new Set(students.filter((student) => student.status === "ACTIVE").map((student) => student.id));
  return links.filter((link) => link.guardianId === guardianId && link.verified && active.has(link.studentId)).map((link) => link.studentId);
}

export function publicationNotifications(userIds: readonly string[], source: Homework | Exam, createdAt: string): Notification[] {
  if (source.status !== "PUBLISHED") return [];
  return userIds.map((userId) => ({ id: `notification-${source.id}-${userId}`, userId, kind: "ACADEMIC", title: source.title, createdAt, read: false, sourceId: source.id }));
}
