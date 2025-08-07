// db.js (Updated)
import { openDB } from 'idb';

const DB_NAME = 'LeanPWA';
const STORE_NAME = 'audit_entries';

export const initDB = async () => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
      }
    },
  });
};

export const saveEntry = async (entry) => {
  const db = await initDB();
  await db.add(STORE_NAME, entry);
};

export const getAllEntries = async () => {
  const db = await initDB();
  return await db.getAll(STORE_NAME);
};

export const deleteEntry = async (id) => {
  const db = await initDB();
  await db.delete(STORE_NAME, id);
};

export const updateEntry = async (entry) => {
  const db = await initDB();
  await db.put(STORE_NAME, entry); // `put` updates or inserts
};
