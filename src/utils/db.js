import { openDB } from 'idb';

const DB_NAME = 'AuditDB';
const STORE_NAME = 'audits';

export const initDB = async () => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
          keyPath: 'id',
          autoIncrement: true,
        });
      }
    },
  });
};

export const addAudit = async (auditData) => {
  const db = await initDB();
  await db.add(STORE_NAME, auditData);
};

export const getAllAudits = async () => {
  const db = await initDB();
  return db.getAll(STORE_NAME);
};
