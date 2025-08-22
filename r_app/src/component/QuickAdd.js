import React, { useState } from 'react';
import db from './db';

export default function QuickAdd({ podId }) {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  async function onAdd(event) {
    event.preventDefault();
    const value = parseFloat(amount);
    if (Number.isNaN(value) || value === 0) return;
    await db.transactions.add({
      date: new Date().toISOString(),
      amount: value < 0 ? value : -value,
      podId: podId ?? null,
      merchant: '',
      note,
      method: 'UPI',
    });
    setAmount('');
    setNote('');
  }

  return (
    <form onSubmit={onAdd} style={{ display: 'flex', gap: 8 }}>
      <input placeholder="Amount (INR)" value={amount} onChange={e => setAmount(e.target.value)} />
      <input placeholder="Note" value={note} onChange={e => setNote(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  );
}