import React, { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import LoginPage from './components/LoginPage';
import { getAllTasks } from './utils/db';

const App = () => {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const u = localStorage.getItem('user');
    if (u) setUser(JSON.parse(u));
  }, []);

  const loadTasks = async () => {
    const all = await getAllTasks();

    if (user?.role === 'admin') {
      setTasks(all);
    } else if (user?.role === 'siteAdmin') {
      setTasks(all.filter((t) => t.user === user.username || t.createdBy === user.username));
    } else {
      setTasks(all.filter((t) => t.user === user.username || t.createdBy === user.username));
    }
  };

  useEffect(() => {
    if (user) loadTasks();
  }, [user]);

  if (!user) return <LoginPage onLogin={setUser} />;

  return (
    <div style={{ padding: 20 }}>
      <h2>Welcome {user.username} ({user.role})</h2>
      <button
        onClick={() => {
          localStorage.removeItem('user');
          setUser(null);
        }}
      >Logout</button>

      <TaskForm currentUser={user} reloadTasks={loadTasks} />
      <TaskList tasks={tasks} currentUser={user} reloadTasks={loadTasks} />
    </div>
  );
};

export default App;
