import { useState, useEffect } from "react";
import "./App.css";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTitle, setNewTitle] = useState<string>("");
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((res) => res.json())
      .then((data) => {
        const fetched: Task[] = data.map((item: { id: number; title: string; completed: boolean }) => ({
          id: item.id,
          title: item.title,
          completed: item.completed,
        }));
        setTasks(fetched);
      });
  }, []);

  const addTask = () => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    const newTask: Task = {
      id: Date.now(),
      title: trimmed,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setNewTitle("");
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>Task List</h1>

      {/* Search */}
      <input
        className="search-input"
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Add Task */}
      <div className="add-task-row">
        <input
          type="text"
          placeholder="New task title..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button type="button" onClick={addTask}>
          Add Task
        </button>
      </div>

      {/* Task List */}
      {filteredTasks.map((task) => (
        <div key={task.id} className="task-item">
          <span
            className={`task-title${task.completed ? " completed" : ""}`}
            onClick={() => toggleTask(task.id)}
          >
            {task.title}
          </span>
          <button type="button" className="delete-btn" onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      ))}

      {filteredTasks.length === 0 && <p className="empty-msg">No tasks found.</p>}
    </div>
  );
}

export default App;
