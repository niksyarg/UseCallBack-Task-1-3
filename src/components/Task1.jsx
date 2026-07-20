import { useState, useCallback } from 'react';
import ChildComponent from './ChildComponent';

export const Task1 = () => {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState('Light');

  const handleClick = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'Light' ? 'Dark' : 'Light'));
  };

  const isDark = theme === 'Dark';

  return (
    <div style={{
      padding: '16px',
      marginBottom: '20px',
      backgroundColor: isDark ? '#2a2a2a' : '#f9f9f9',
      color: isDark ? '#fff' : '#000',
      borderRadius: '8px',
      border: '1px solid #ccc'
    }}>
      <h3>დავალება 1: useCallback ტესტირება</h3>
      <p>Count: <strong>{count}</strong> | Theme: <strong>{theme}</strong></p>
      
      <button onClick={toggleTheme}>Change Theme</button>

      <ChildComponent onClick={handleClick} />
    </div>
  );
};