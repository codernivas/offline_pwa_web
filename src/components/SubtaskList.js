import React, { useState } from 'react';
import { updateTask } from '../utils/db';

const SubtaskList = ({ task, reloadTasks }) => {
  const [subtask, setSubtask] = useState('');

  const addSubtask = async () => {
    if (!subtask) return;
    const updated = {
      ...task,
      subtasks: [...task.subtasks, { text: subtask, done: false }],
    };
    await updateTask(updated);
    setSubtask('');
    reloadTasks();
  };

  const toggleSubtask = async (index) => {
    const updated = { ...task };
    updated.subtasks[index].done = !updated.subtasks[index].done;
    await updateTask(updated);
    reloadTasks();
  };

  return (
    <div>
      <h4>Subtasks</h4>
      <ul>
        {task.subtasks?.map((sub, idx) => (
          <li key={idx}>
            <input
              type="checkbox"
              checked={sub.done}
              onChange={() => toggleSubtask(idx)}
            />
            {sub.text}
          </li>
        ))}
      </ul>
      <input
        value={subtask}
        onChange={(e) => setSubtask(e.target.value)}
        placeholder="New subtask"
      />
      <button onClick={addSubtask}>Add Subtask</button>
    </div>
  );
};

export default SubtaskList;
