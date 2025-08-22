import React, { useEffect, useState } from 'react';
import db from './db';
import { computeSafeToSpend } from './utils';
import QuickAdd from './QuickAdd';

export default function Pods() {
  const [pods, setPods] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    (async () => {
      const podsAll = await db.pods.toArray();
      const txAll = await db.transactions.toArray();
      setPods(podsAll);
      setTransactions(txAll);
    })();
  }, []);

  async function addPod() {
    const name = prompt('Pod name (e.g., Groceries)') || 'Pod';
    const target = parseFloat(prompt('Target for this period (INR)') || '0');
    const periodStart = new Date();
    const periodEnd = new Date();
    periodEnd.setDate(periodStart.getDate() + 14);
    await db.pods.add({
      name,
      target,
      periodStart: periodStart.toISOString().slice(0, 10),
      periodEnd: periodEnd.toISOString().slice(0, 10),
      safeToSpend: 0,
    });
    setPods(await db.pods.toArray());
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Pods</h2>
      <button onClick={addPod}>New Pod</button>
      <div style={{ display: 'grid', gap: 12, marginTop: 12 }}>
        {pods.map(pod => {
          const sts = computeSafeToSpend({ pod, transactions });
          return (
            <div key={pod.id} style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>{pod.name}</strong>
                <span>Target: ₹{pod.target}</span>
              </div>
              <div>Safe-to-Spend: <strong>₹{sts}</strong></div>
              <div style={{ marginTop: 8 }}>
                <QuickAdd podId={pod.id} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}