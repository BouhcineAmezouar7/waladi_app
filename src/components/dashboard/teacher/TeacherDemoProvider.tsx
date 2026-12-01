"use client";
import {createContext,useContext,useState,type ReactNode} from "react";
import {initialRecords,initialAttendance,initialThreads,type Module,type RecordItem,type AttendanceStatus} from "@/data/teacher-dashboard";
function useTeacherState(){
 const [records,setRecords]=useState(initialRecords);const [attendance,setAttendance]=useState(initialAttendance);const [threads,setThreads]=useState(initialThreads);const [unread,setUnread]=useState(["1","2","3"]);const [unreadNotifications,setUnreadNotifications]=useState(["n1","n2","n3"]);const [profile,setProfile]=useState({name:"",email:"teacher@example.ma",emailUpdates:true});
 function upsert(module:Module,record:RecordItem){setRecords(old=>({...old,[module]:old[module].some(r=>r.id===record.id)?old[module].map(r=>r.id===record.id?record:r):[...old[module],record]}));}
 function remove(module:Module,id:string){setRecords(old=>({...old,[module]:old[module].filter(r=>r.id!==id)}));}
 function mark(date:string,ids:string[],status:AttendanceStatus){setAttendance(old=>({...old,[date]:{...old[date],...Object.fromEntries(ids.map(id=>[id,status]))}}));}
 function reply(id:string,value:string){setThreads(old=>old.map(t=>t.id===id?{...t,messages:[...t.messages,{text:value,mine:true}]}:t));}
 return {records,upsert,remove,attendance,mark,threads,reply,unread,setUnread,unreadNotifications,setUnreadNotifications,profile,setProfile};
}
const Context=createContext<ReturnType<typeof useTeacherState>|null>(null);
export function TeacherDemoProvider({children}:{children:ReactNode}){return <Context.Provider value={useTeacherState()}>{children}</Context.Provider>}
export function useTeacherDemo(){const value=useContext(Context);if(!value)throw new Error("TeacherDemoProvider missing");return value;}
