import { Task1 } from './components/Task1';
import { Task2 } from './components/Task2';
import { Task3 } from './components/Task3';

function App() {
  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center' }}>useCallback Homework</h1>
      
      <Task1 />
      <Task2 />
      <Task3 />
    </div>
  );
}

export default App;