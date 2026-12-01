"use client";
import {createContext,useContext,useState,type ReactNode} from "react";
import {homework,threads,notifications} from "@/data/student-dashboard";
function useDemo(){
 const [done,setDone]=useState<string[]>(homework.filter(h=>h.done).map(h=>h.id));
 const [unread,setUnread]=useState<string[]>(threads.map(m=>m.id));
 const [unreadNotifications,setUnreadNotifications]=useState<string[]>(notifications.slice(0,3).map(n=>n.id));
 const [replies,setReplies]=useState<Record<string,string[]>>({});
 const [preferences,setPreferences]=useState({reminders:true,schoolUpdates:true});
 const toggleHomework=(id:string)=>setDone(old=>old.includes(id)?old.filter(v=>v!==id):[...old,id]);
 const readThread=(id:string)=>setUnread(old=>old.filter(v=>v!==id));
 const toggleNotification=(id:string)=>setUnreadNotifications(old=>old.includes(id)?old.filter(v=>v!==id):[...old,id]);
 const reply=(id:string,body:string)=>{const value=body.trim();if(value)setReplies(old=>({...old,[id]:[...(old[id]??[]),value]}));};
 return {done,toggleHomework,unread,readThread,unreadNotifications,toggleNotification,markAllRead:()=>setUnreadNotifications([]),replies,reply,preferences,setPreferences,profile:{name:""}};
}
const Context=createContext<ReturnType<typeof useDemo>|null>(null);
export function StudentDemoProvider({children}:{children:ReactNode}){const state=useDemo();return <Context.Provider value={state}>{children}</Context.Provider>;}
export function useStudentDemo(){const value=useContext(Context);if(!value)throw new Error("StudentDemoProvider missing");return value;}
