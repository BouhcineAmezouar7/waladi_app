export const demoDate = "2026-11-30";
export const classes = [{id:"4a",name:"@grade4a"},{id:"4b",name:"@grade4b"}] as const;
export const students = [
 {id:"yassine",name:"@yassine",classId:"4a"},{id:"salma",name:"@salma",classId:"4a"},{id:"adam",name:"@adam",classId:"4a"},{id:"lina",name:"@lina",classId:"4a"},{id:"omar",name:"@omar",classId:"4b"},{id:"nour",name:"@nour",classId:"4b"}
] as const;
export const subjects = ["@math","@arabic","@science","@english","@social"] as const;
export const weekdays = ["@mon","@tue","@wed","@thu","@fri"] as const;
export type Module = "grades"|"exams"|"homework"|"resources"|"announcements"|"calendar";
export type RecordItem = {id:string; [key:string]:string};
export type Field = {key:string;kind?:"class"|"student"|"subject"|"date"|"time"|"number"|"textarea"|"status"|"url";options?:string[]};
export const configs: Record<Module,Field[]> = {
 grades:[{key:"studentId",kind:"student"},{key:"subject",kind:"subject"},{key:"title"},{key:"score",kind:"number"},{key:"date",kind:"date"}],
 exams:[{key:"classId",kind:"class"},{key:"subject",kind:"subject"},{key:"title"},{key:"date",kind:"date"},{key:"time",kind:"time"},{key:"status",kind:"status",options:["@upcoming","@completed"]}],
 homework:[{key:"classId",kind:"class"},{key:"subject",kind:"subject"},{key:"title"},{key:"description",kind:"textarea"},{key:"due",kind:"date"},{key:"status",kind:"status",options:["@pending","@completed"]}],
 resources:[{key:"classId",kind:"class"},{key:"subject",kind:"subject"},{key:"title"},{key:"description",kind:"textarea"},{key:"url",kind:"url"}],
 announcements:[{key:"classId",kind:"class"},{key:"title"},{key:"description",kind:"textarea"},{key:"date",kind:"date"},{key:"status",kind:"status",options:["@draft","@published"]}],
 calendar:[{key:"title"},{key:"date",kind:"date"},{key:"time",kind:"time"},{key:"description",kind:"textarea"}]
};
export const initialRecords: Record<Module,RecordItem[]> = {
 grades:[{id:"g1",studentId:"yassine",subject:"@math",title:"@quiz",score:"18",date:"2026-11-25"},{id:"g2",studentId:"salma",subject:"@arabic",title:"@quiz",score:"19",date:"2026-11-25"},{id:"g3",studentId:"adam",subject:"@science",title:"@quiz",score:"17",date:"2026-11-25"},{id:"g4",studentId:"lina",subject:"@english",title:"@quiz",score:"18.5",date:"2026-11-25"},{id:"g5",studentId:"omar",subject:"@math",title:"@quiz",score:"16",date:"2026-11-25"}],
 exams:[{id:"e1",classId:"4a",subject:"@science",title:"@examTitle",date:"2026-12-05",time:"10:00",status:"@upcoming"}],
 homework:[{id:"h1",classId:"4a",subject:"@math",title:"@mathExercise",description:"@mathDetail",due:"2026-12-01",status:"@pending"},{id:"h2",classId:"4a",subject:"@arabic",title:"@arabicReading",description:"@readingDetail",due:"2026-12-01",status:"@pending"},{id:"h3",classId:"4a",subject:"@science",title:"@plantLife",description:"@scienceDetail",due:"2026-12-02",status:"@pending"},{id:"h4",classId:"4b",subject:"@english",title:"@worksheet",description:"@englishDetail",due:"2026-12-02",status:"@pending"}],
 resources:[{id:"r1",classId:"4a",subject:"@math",title:"@resource1",description:"@resourceDesc",url:""},{id:"r2",classId:"4b",subject:"@arabic",title:"@resource2",description:"@resourceDesc",url:""}],
 announcements:[{id:"a1",classId:"4a",title:"@announcement1",description:"@announcementDetail",date:demoDate,status:"@published"}],
 calendar:[{id:"c1",title:"@meeting",date:"2026-12-02",time:"09:00",description:"@school"},{id:"c2",title:"@scienceExam",date:"2026-12-05",time:"10:00",description:"@grade4a"},{id:"c3",title:"@staffMeeting",date:"2026-12-01",time:"15:00",description:"@school"}]
};
export const schedule = [
 {id:"s1",day:"@mon",classId:"4a",subject:"@math",start:"08:00",end:"08:45"},{id:"s2",day:"@mon",classId:"4a",subject:"@arabic",start:"09:00",end:"09:45"},{id:"s3",day:"@mon",classId:"4a",subject:"@science",start:"10:15",end:"11:00"},{id:"s4",day:"@mon",classId:"4b",subject:"@english",start:"11:15",end:"12:00"},{id:"s5",day:"@tue",classId:"4b",subject:"@math",start:"08:00",end:"08:45"},{id:"s6",day:"@wed",classId:"4a",subject:"@social",start:"09:00",end:"09:45"},{id:"s7",day:"@thu",classId:"4b",subject:"@science",start:"10:15",end:"11:00"},{id:"s8",day:"@fri",classId:"4a",subject:"@english",start:"08:00",end:"08:45"}
];
export type AttendanceStatus = "present"|"late"|"absent";
export const initialAttendance:Record<string,Record<string,AttendanceStatus>> = {[demoDate]:{yassine:"present",salma:"present",adam:"present",lina:"late",omar:"present",nour:"present"}};
export type Thread={id:string;name:string;messages:{text:string;mine:boolean}[]};
export const initialThreads:Thread[]=[{id:"1",name:"@parentY",messages:[{text:"@msg1",mine:false}]},{id:"2",name:"@admin",messages:[{text:"@msg2",mine:false}]},{id:"3",name:"@parentS",messages:[{text:"@msg3",mine:false}]}];
export const notifications=[{id:"n1",title:"@notification1",detail:"@msg1"},{id:"n2",title:"@notification2",detail:"@scienceExam"},{id:"n3",title:"@notification3",detail:"@mathExercise"}];
