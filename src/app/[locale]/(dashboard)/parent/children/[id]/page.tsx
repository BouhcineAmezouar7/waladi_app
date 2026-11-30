import { notFound } from "next/navigation";
import { ChildDetailsPage } from "@/components/dashboard/parent/pages/ChildrenPages";

export default async function Page({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;
 if (id !== "yassine" && id !== "salma") notFound();
 return <ChildDetailsPage id={id}/>;
}
