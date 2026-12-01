import { notFound } from "next/navigation";
import { initialThreads } from "@/data/teacher-dashboard";
import { ConversationPage } from "@/components/dashboard/teacher/CommunicationPages";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!initialThreads.some((item) => item.id === id)) notFound();
  return <ConversationPage id={id} />;
}
