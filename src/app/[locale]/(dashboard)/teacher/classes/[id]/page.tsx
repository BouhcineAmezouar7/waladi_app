import { notFound } from "next/navigation";
import { classes } from "@/data/teacher-dashboard";
import { ClassDetail } from "@/components/dashboard/teacher/PeoplePages";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!classes.some((item) => item.id === id)) notFound();
  return <ClassDetail id={id} />;
}
