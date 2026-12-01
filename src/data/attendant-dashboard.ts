export const stops = [
 {id:'s1',name:'stop1',time:'07:20',afternoon:'16:45'},
 {id:'s2',name:'stop2',time:'07:30',afternoon:'16:35'},
 {id:'s3',name:'stop3',time:'07:40',afternoon:'16:25'},
 {id:'s4',name:'stop4',time:'07:55',afternoon:'16:10'},
] as const;
export type StopId = typeof stops[number]['id'];
export type Direction = 'morning' | 'afternoon';
export type RiderStatus = 'waiting' | 'onboard' | 'handedOver' | 'noShow';
export type Phase = 'ready' | 'moving' | 'stopped' | 'finished';
const names = ['Yassine El Amrani','Salma Benali','Adam Alaoui','Lina Idrissi','Amine Bennis','Nour El Fassi','Imane Saidi','Omar Amrani','Aya Bennani','Rayan El Alami','Meryem Ait Ali','Ilyas Mansouri','Hiba El Idrissi','Sami Tahiri','Ines Berrada','Anas Naciri','Sara Chafik','Younes Lahlou'];
const arabic = ['ياسين العمراني','سلمى بنعلي','آدم العلوي','لينا الإدريسي','أمين بنيس','نور الفاسي','إيمان السعيدي','عمر العمراني','آية بناني','ريان العلمي','مريم آيت علي','إلياس المنصوري','هبة الإدريسي','سامي الطاهري','إيناس برادة','أنس الناصري','سارة شفيق','يونس لحلو'];
export type Rider = {id:string; name:string; arName:string; grade:number; stop:StopId; code:string};
export const riders: Rider[] = names.map((name,i)=>({id:`r${i+1}`,name,arName:arabic[i],grade:i===0?4:i===1?1:1+i%6,stop:i<5?'s1':i<12?'s2':'s3',code:`DEMO-${String(i+1).padStart(3,'0')}`}));
export function itinerary(direction:Direction): StopId[]{return direction==='morning'?['s1','s2','s3','s4']:['s4','s3','s2','s1'];}
export function actionAt(direction:Direction,stop:StopId): 'boarding'|'dropOff' {return (direction==='morning'?stop==='s4':stop!=='s4')?'dropOff':'boarding';}
export function eligibleAt(rider:Rider,stop:StopId){return stop==='s4'||rider.stop===stop;}
export type Trip = {id:string;date:string;direction:Direction;boarded:number;handedOver:number;noShow:number};
export const initialHistory:Trip[]=[{id:'T-102',date:'2026-11-27',direction:'afternoon',boarded:17,handedOver:17,noShow:1},{id:'T-101',date:'2026-11-27',direction:'morning',boarded:18,handedOver:18,noShow:0}];
export type IncidentKind='delay'|'handover'|'safety'|'other';
export type Incident={id:string;kind:IncidentKind;description:string;time:string};
export type JourneyEvent={id:string;riderId:string;status:RiderStatus;stop:StopId;time:string};
export const notifications=[{id:'n1',title:'notice1',detail:'notice1Detail',time:'07:00'},{id:'n2',title:'notice2',detail:'notice2Detail',time:'06:45'},{id:'n3',title:'notice3',detail:'notice3Detail',time:'06:30'}] as const;
export const bus={number:'B-03',route:'R-02',capacity:24,school:'Lycée Al Manar'} as const;
