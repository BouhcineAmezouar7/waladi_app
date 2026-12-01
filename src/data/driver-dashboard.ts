export const stops = [
  { id: 's1', name: 'stop1', time: '07:20', riders: 5, x: 57, y: 190 },
  { id: 's2', name: 'stop2', time: '07:30', riders: 7, x: 159, y: 108 },
  { id: 's3', name: 'stop3', time: '07:40', riders: 6, x: 279, y: 152 },
  { id: 's4', name: 'stop4', time: '07:55', riders: 0, x: 402, y: 56 },
] as const;
export type Phase = 'ready' | 'moving' | 'stopped' | 'finished';
export type Trip = { id: string; date: string; direction: 'morning' | 'afternoon'; count: number; status: 'finished' };
export type IncidentKind = 'maintenance' | 'delay' | 'safety' | 'other';
export type Incident = { id: string; kind: IncidentKind; description: string; date: string };
export const initialHistory: Trip[] = [
  { id: 'T-102', date: '2026-11-27', direction: 'afternoon', count: 4, status: 'finished' },
  { id: 'T-101', date: '2026-11-27', direction: 'morning', count: 4, status: 'finished' },
  { id: 'T-100', date: '2026-11-26', direction: 'morning', count: 4, status: 'finished' },
];
export const notifications = [
  { id: 'n1', title: 'notice1', detail: 'notice1Detail', time: '07:00' },
  { id: 'n2', title: 'notice2', detail: 'notice2Detail', time: '06:45' },
  { id: 'n3', title: 'notice3', detail: 'notice3Detail', time: '06:30' },
] as const;
export const bus = { number: 'B-03', plate: '12345-A-6', capacity: 24, route: 'R-02', odometer: 48520 } as const;
