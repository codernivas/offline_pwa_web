import React, { useState } from 'react';
import { deleteTask, updateTask } from '../utils/db';
import SubtaskList from './SubtaskList';

const TaskList = ({ tasks, reloadTasks }) => {
  const handleDelete = async (id) => {
    await deleteTask(id);
    reloadTasks();
  };

  const updateStatus = async (task, newStatus) => {
    await updateTask({ ...task, status: newStatus });
    reloadTasks();
  };

  return (
    <div>
      <h3>Task List</h3>
      {tasks.map((task) => (
        <div key={task.id} style={{ border: '1px solid gray', padding: 10, margin: 10 }}>
          <p><strong>{task.title}</strong> [{task.status}]</p>
          <p>User: {task.user}</p>
          <button onClick={() => updateStatus(task, 'In Progress')}>In Progress</button>
          <button onClick={() => updateStatus(task, 'Completed')}>Completed</button>
          <button onClick={() => handleDelete(task.id)}>Delete</button>

          <SubtaskList task={task} reloadTasks={reloadTasks} />
        </div>
      ))}
    </div>
  );
};

export default TaskList;
