import { notFound } from "next/navigation";
import { ConversationPage } from "@/components/dashboard/parent/pages/CommunityPages";

export default async function Page({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;
 if (id !== "teacher" && id !== "school") notFound();
 return <ConversationPage id={id}/>;
}
