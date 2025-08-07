import { openDB } from 'idb';

const DB_NAME = 'OfflineTodoDB';

export const initDB = async () => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('tasks')) {
        const store = db.createObjectStore('tasks', { keyPath: 'id', autoIncrement: true });
        store.createIndex('user', 'user');
      }
    },
  });
};

export const addTask = async (task) => {
  const db = await initDB();
  await db.add('tasks', task);
};

export const getTasksByUser = async (user) => {
  const db = await initDB();
  return await db.getAllFromIndex('tasks', 'user', user);
};

export const updateTask = async (updatedTask) => {
  const db = await initDB();
  await db.put('tasks', updatedTask);
};

export const deleteTask = async (id) => {
  const db = await initDB();
  await db.delete('tasks', id);
};

export const getAllTasks = async () => {
  const db = await initDB();
  return await db.getAll('tasks');
};
