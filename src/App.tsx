import { useState } from "react";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Buy groceries", completed: false },
    { id: 2, title: "Do laundry", completed: true },
    { id: 3, title: "Complete assignment", completed: false },
    { id: 4, title: "Go for a walk", completed: true },
  ]);

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task List</h1>

      {tasks.map((task) => (
        <div key={task.id} style={{ marginBottom: "15px" }}>
          <p>
            {task.title} -{" "}
            {task.completed ? "Completed" : "Not Completed"}
          </p>

          <button
            onClick={() => deleteTask(task.id)}
            style={{ marginTop: "5px" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;