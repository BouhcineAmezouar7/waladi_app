import { RecordManager } from "@/components/dashboard/school/RecordManager";
export default async function Page({searchParams}:{searchParams:Promise<{create?:string|string[]}>}){const {create}=await searchParams;return <RecordManager module="subjects" create={create==="1"}/>;}
