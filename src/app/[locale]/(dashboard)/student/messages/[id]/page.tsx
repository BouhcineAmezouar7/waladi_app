import {notFound} from "next/navigation";
import {threads} from "@/data/student-dashboard";
import {MessagesPage} from "@/components/dashboard/student/CommunityPages";
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;if(!threads.some(item=>item.id===id))notFound();return <MessagesPage id={id}/>;}
