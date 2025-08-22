import React from 'react';

export default function Daily() {
  const today = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
  return (
    <div style={{ padding: 16 }}>
      <h2>Daily Check-in</h2>
      <p>How are you feeling about money today? {today}</p>
    </div>
  );
}