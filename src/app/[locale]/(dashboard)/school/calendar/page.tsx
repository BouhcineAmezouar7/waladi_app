import { CalendarPage } from "@/components/dashboard/school/SchoolToolsPages";
export default async function Page({searchParams}:{searchParams:Promise<{create?:string|string[]}>}){const {create}=await searchParams;return <CalendarPage create={create==="1"}/>;}
