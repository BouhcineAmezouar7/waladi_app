import { notFound } from "next/navigation";
import { students } from "@/data/teacher-dashboard";
import { StudentDetail } from "@/components/dashboard/teacher/PeoplePages";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!students.some((item) => item.id === id)) notFound();
  return <StudentDetail id={id} />;
}
