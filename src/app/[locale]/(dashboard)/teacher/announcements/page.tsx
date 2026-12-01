import { RecordManager } from "@/components/dashboard/teacher/RecordManager";
export default async function Page({searchParams}:{searchParams:Promise<{create?:string|string[]}>}) { const create=(await searchParams).create==="1"; return <RecordManager key={create?"create":"list"} module="announcements" create={create}/>; }
