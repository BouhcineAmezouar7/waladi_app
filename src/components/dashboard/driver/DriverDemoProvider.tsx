"use client";
import { createContext, useContext, useState, type ReactNode } from 'react';
import { initialHistory, stops, notifications, type Phase, type Trip, type Incident, type IncidentKind } from '@/data/driver-dashboard';

function useDriverModel() {
  const [phase, setPhase] = useState<Phase>('ready');
  const [stopIndex, setStopIndex] = useState(0);
  const [history, setHistory] = useState<Trip[]>(initialHistory);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [unread, setUnread] = useState<string[]>(notifications.map(n => n.id));
  const [alerts, setAlerts] = useState(true);
  const [checks, setChecks] = useState<string[]>([]);
  const parked = phase !== 'moving'; // Demo state, not a real vehicle signal.
  const completed = phase === 'finished' ? stops.length : stopIndex;
  const checkReady = checks.length === 3;
  function toggleCheck(id: string) {
    if (phase !== 'ready' && phase !== 'finished') return;
    if (!['vehicle','route','team'].includes(id)) return;
    setChecks(old => old.includes(id) ? old.filter(v => v !== id) : [...old,id]);
  }
  function startTrip() {
    if (phase !== 'ready' || !checkReady) return;
    setPhase('moving');
  }
  function simulateArrival() {
    if (phase === 'moving') setPhase('stopped');
  }
  function confirmStop() {
    if (phase !== 'stopped') return;
    if (stopIndex === stops.length - 1) {
      setPhase('finished');
      setHistory(old => [{ id: `T-${Date.now()}`, date: new Date().toISOString().slice(0,10), direction:'morning', count: stops.length, status:'finished' }, ...old]);
    } else {
      setStopIndex(i => i + 1);
      setPhase('moving');
    }
  }
  function resetDemo() {
    if (phase !== 'finished') return;
    setChecks([]); setStopIndex(0); setPhase('ready');
  }
  function addIncident(kind: IncidentKind, description: string) {
    if (!parked || !description.trim()) return false;
    setIncidents(old => [{ id: String(Date.now()), kind, description: description.trim(), date: new Date().toISOString().slice(0,10) }, ...old]);
    return true;
  }
  return { phase, parked, stopIndex, completed, history, incidents, unread, alerts, setAlerts, checks, toggleCheck, checkReady, startTrip, simulateArrival, confirmStop, resetDemo, addIncident, markRead: (id:string) => setUnread(old=>old.filter(v=>v!==id)), markAllRead: () => setUnread([]) };
}
const DriverContext = createContext<ReturnType<typeof useDriverModel> | null>(null);
export function DriverDemoProvider({children}:{children:ReactNode}) {
  const model = useDriverModel();
  return <DriverContext.Provider value={model}>{children}</DriverContext.Provider>;
}
export function useDriverDemo(){const value=useContext(DriverContext);if(!value)throw new Error('DriverDemoProvider missing');return value;}
