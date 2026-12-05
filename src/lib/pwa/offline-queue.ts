import type { TransportEvent } from "@/types/domain";

const DATABASE = "wladi-transport";
const STORE = "pending-events";

function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function createPendingTransportEvent(event: Omit<TransportEvent, "id" | "pendingSync">): TransportEvent {
  return { ...event, id: crypto.randomUUID(), pendingSync: true };
}

export async function enqueueTransportEvent(event: TransportEvent): Promise<void> {
  const db = await database();
  await new Promise<void>((resolve, reject) => {
    const request = db.transaction(STORE, "readwrite").objectStore(STORE).put({ ...event, pendingSync: true });
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
  db.close();
}

export async function pendingTransportEvents(): Promise<TransportEvent[]> {
  const db = await database();
  const events = await new Promise<TransportEvent[]>((resolve, reject) => {
    const request = db.transaction(STORE, "readonly").objectStore(STORE).getAll();
    request.onsuccess = () => resolve(request.result as TransportEvent[]);
    request.onerror = () => reject(request.error);
  });
  db.close();
  return events;
}

export async function removePendingTransportEvent(id: string): Promise<void> {
  const db = await database();
  await new Promise<void>((resolve, reject) => {
    const request = db.transaction(STORE, "readwrite").objectStore(STORE).delete(id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
  db.close();
}
