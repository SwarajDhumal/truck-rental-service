import Dexie from 'dexie';

export const db = new Dexie('budgeting_app');
db.version(1).stores({
  pods: '++id, name, periodStart, periodEnd, target, safeToSpend',
  transactions: '++id, date, amount, podId, merchant, note, method',
  bills: '++id, name, amount, dueDay, autopay, podId'
});

export default db;