import React, { useEffect, useState } from 'react';
import db from './db';

export default function Bills() {
  const [bills, setBills] = useState([]);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [dueDay, setDueDay] = useState('1');

  useEffect(() => { (async () => setBills(await db.bills.toArray()))(); }, []);

  async function addBill(event) {
    event.preventDefault();
    await db.bills.add({ name, amount: parseFloat(amount || '0'), dueDay: parseInt(dueDay || '1'), autopay: false, podId: null });
    setBills(await db.bills.toArray());
    setName(''); setAmount(''); setDueDay('1');
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Bills</h2>
      <form onSubmit={addBill} style={{ display: 'flex', gap: 8 }}>
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />
        <input placeholder="Due Day" value={dueDay} onChange={e => setDueDay(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      <ul>
        {bills.map(bill => (
          <li key={bill.id}>{bill.name} - ₹{bill.amount} (day {bill.dueDay})</li>
        ))}
      </ul>
    </div>
  );
}