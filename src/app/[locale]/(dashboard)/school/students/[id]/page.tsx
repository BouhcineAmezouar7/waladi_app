import { notFound } from "next/navigation";
import { StudentDetail } from "@/components/dashboard/school/RecordManager";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  // Records created in the frontend demo use this same safe ID shape and live in
  // the layout-level client provider. Reject malformed route input here while
  // allowing the client state to resolve newly created records.
  if (!/^students-[a-zA-Z0-9-]+$/.test(id)) {
    notFound();
  }
  return <StudentDetail id={id} />;
}
