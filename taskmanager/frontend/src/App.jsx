import { useState } from "react";
import axios from "axios";

function App() {
  const [task, setTask] = useState("");

  const addTask = async () => {
    if (!task.trim()) return;

    try {
      await axios.post("http://localhost:5000/tasks", {
        title: task,
      });

      alert("Task Added Successfully");
      setTask("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Task Manager</h1>

      <input
        type="text"
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>
        Add Task
      </button>
    </div>
  );
}

export default App;