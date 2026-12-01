export const demoDate = "2026-11-30";
export const subjects = [
  { id:"math", teacher:"teacherMath", score:94, previous:89, color:"#fff0cf" },
  { id:"arabic", teacher:"teacherArabic", score:90, previous:87, color:"#f3e8fa" },
  { id:"science", teacher:"teacherScience", score:92, previous:88, color:"#e2f1f8" },
  { id:"english", teacher:"teacherEnglish", score:93, previous:90, color:"#f3e8fa" },
  { id:"social", teacher:"teacherSocial", score:91, previous:85, color:"#eaf6c5" },
] as const;
export type SubjectId = typeof subjects[number]["id"];
export const homework = [
  {id:"h1", subject:"math",title:"homework1",detail:"instruction1",due:"2026-12-01",done:false},
  {id:"h2", subject:"arabic",title:"homework2",detail:"instruction2",due:"2026-12-01",done:false},
  {id:"h3", subject:"science",title:"homework3",detail:"instruction3",due:"2026-12-01",done:false},
  {id:"h4", subject:"english",title:"homework4",detail:"instruction4",due:"2026-11-27",done:true},
] as const;
export const weekdays = ["mon","tue","wed","thu","fri"] as const;
export const schedule: Record<typeof weekdays[number], readonly SubjectId[]> = {mon:["math","arabic","science","english"],tue:["arabic","math","social","science"],wed:["science","english","math","social"],thu:["math","social","arabic","english"],fri:["english","science","arabic","math"]};
export const times = ["08:00 – 08:45","09:00 – 09:45","10:15 – 11:00","11:15 – 12:00"];
export const events = [
 {id:"e1",title:"meeting",date:"2026-12-02",time:"09:00 – 12:00",kind:"meeting"},
 {id:"e2",title:"exam1",date:"2026-12-05",time:"10:00 – 11:00",kind:"exam"},
 {id:"e3",title:"exam2",date:"2026-12-08",time:"08:00 – 08:45",kind:"exam"},
 {id:"e4",title:"trip",date:"2026-12-10",time:"09:00 – 15:00",kind:"activity"},
 {id:"e5",title:"exam3",date:"2026-12-14",time:"09:00 – 09:45",kind:"exam"},
] as const;
export const attendance = Array.from({length:25},(_,i)=>{const date=new Date(Date.UTC(2026,10,30));let n=0;while(n<i){date.setUTCDate(date.getUTCDate()-1);if(date.getUTCDay()!==0&&date.getUTCDay()!==6)n++;}return {date:date.toISOString().slice(0,10),status:i===8?"absent":i===4?"late":"present"} as const;});
export const resources=[{id:"r1",subject:"math",title:"resource1",detail:"resourceText1"},{id:"r2",subject:"arabic",title:"resource2",detail:"resourceText2"},{id:"r3",subject:"science",title:"resource3",detail:"resourceText3"},{id:"r4",subject:"english",title:"resource4",detail:"resourceText4"}] as const;
export const achievements=[{id:"reading-star",title:"readingStar",detail:"achievement1",points:100},{id:"homework-hero",title:"homeworkHero",detail:"achievement2",points:100},{id:"attentive-student",title:"attentiveStudent",detail:"achievement3",points:80},{id:"math-explorer",title:"mathExplorer",detail:"achievement4",points:80},{id:"curious-learner",title:"curiousLearner",detail:"achievement5",points:60}] as const;
export const threads=[{id:"m1",name:"teacherMath",body:"message1",time:"10:24"},{id:"m2",name:"teacherScience",body:"message2",time:"09:17"},{id:"m3",name:"schoolOffice",body:"message3",time:"08:00"}] as const;
export const notifications=[{id:"n1",title:"notification1",date:demoDate,path:"/student/homework"},{id:"n2",title:"notification2",date:demoDate,path:"/student/exams"},{id:"n3",title:"notification3",date:"2026-11-27",path:"/student/achievements"},{id:"n4",title:"notification4",date:"2026-11-26",path:"/student/calendar"}] as const;
