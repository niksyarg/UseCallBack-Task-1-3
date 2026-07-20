import { useState, useCallback } from 'react';

export const Task2 = () => {
  const [name, setName] = useState('');
  const handleClick = useCallback(() => {
    console.log(`შეყვანილი სახელი: "${name}"`);
  }, [name]);

  return (
    <div style={{ padding: '16px', marginBottom: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>დავალება 2: Input & Name Logging</h3>
      
      <input
        type="text"
        placeholder="შეიყვანე სახელი..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: '8px', marginRight: '10px' }}
      />

      <button onClick={handleClick}>Show Name</button>
    </div>
  );
};