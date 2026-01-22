import React, { useState } from 'react';

function App() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTaskList([...taskList, task]);
      setTask(""); 
    }
  };

  const deleteTask = (indexToRemove) => {
    const updatedList = taskList.filter((_, index) => index !== indexToRemove);
    setTaskList(updatedList);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <h1 className="app-title">✓ Task Master</h1>
        <p className="app-subtitle">Stay organized and productive</p>
      </div>

      <div className="task-card">
        <div className="input-section">
          <input
            type="text"
            className="task-input"
            placeholder="Add a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={addTask} className="add-button">
            <span className="button-icon">+</span>
            <span>Add</span>
          </button>
        </div>

        {taskList.length === 0 ? (
          <div className="empty-state">
            <p className="empty-icon">📝</p>
            <p className="empty-text">No tasks yet. Add one to get started!</p>
          </div>
        ) : (
          <ul className="task-list">
            {taskList.map((item, index) => (
              <li key={index} className="task-item">
                <div className="task-content">
                  <span className="task-number">{index + 1}</span>
                  <span className="task-text">{item}</span>
                </div>
                <button
                  onClick={() => deleteTask(index)}
                  className="delete-button"
                  title="Delete task"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="task-footer">
          <div className="task-stats">
            <span className="stat-label">Total Tasks:</span>
            <span className="stat-value">{taskList.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
