import React, { useState } from 'react';
import { addTask } from '../utils/db';
import { USERS } from '../data/users';

const TaskForm = ({ currentUser, reloadTasks }) => {
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState(currentUser.username);

  const assignableUsers = () => {
    if (currentUser.role === 'admin') return USERS;
    if (currentUser.role === 'siteAdmin') return USERS.filter(u => u.role === 'member' || u.username === currentUser.username);
    return USERS.filter(u => u.username === currentUser.username);
  };

  const handleAdd = async () => {
    const task = {
      title,
      user: assignee,
      status: 'Pending',
      subtasks: [],
      createdAt: Date.now(),
      createdBy: currentUser.username,
    };
    await addTask(task);
    setTitle('');
    setAssignee(currentUser.username);
    reloadTasks();
  };

  return (
    <div>
      <h3>Add Task</h3>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={assignee} onChange={(e) => setAssignee(e.target.value)}>
        {assignableUsers().map((u) => (
          <option key={u.username} value={u.username}>{u.username}</option>
        ))}
      </select>

      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default TaskForm;
