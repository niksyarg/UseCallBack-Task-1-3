import { useState, useCallback } from 'react';
import ChildComponent from './ChildComponent';

export const Task3 = () => {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState('Light');


  const handleIncrease = useCallback(() => {
    setCount((prevCount) => prevCount + 1);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'Light' ? 'Dark' : 'Light'));
  };

  const isDark = theme === 'Dark';

  return (
    <div style={{
      padding: '16px',
      backgroundColor: isDark ? '#1a1a1a' : '#f0f4f8',
      color: isDark ? '#fff' : '#000',
      borderRadius: '8px',
      border: '1px solid #ccc'
    }}>
      <h3>დავალება 3: Theme vs Count Render Optimization</h3>
      <p>Count: <strong>{count}</strong></p>
      <p>Current Theme: <strong>{theme}</strong></p>

      <button onClick={toggleTheme} style={{ marginRight: '10px' }}>
        Change Theme
      </button>

      <button onClick={handleIncrease} style={{ marginRight: '10px' }}>
        Increase Count (Parent-იდან)
      </button>


      <ChildComponent onClick={handleIncrease} label="Increase Count (Child-იდან)" />
    </div>
  );
};