import { notFound } from "next/navigation";
import { StudentDetail } from "@/components/dashboard/school/RecordManager";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!["students-1", "students-2", "students-3", "students-4"].includes(id)) {
    notFound();
  }
  return <StudentDetail id={id} />;
}
