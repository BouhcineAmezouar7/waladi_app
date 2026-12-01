import {notFound} from "next/navigation";
import {homework} from "@/data/student-dashboard";
import {HomeworkPage} from "@/components/dashboard/student/LearningPages";
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;if(!homework.some(item=>item.id===id))notFound();return <HomeworkPage id={id}/>;}
