import { useState } from "react";
import TaskCard from "../Components/TaskCard";

function Tasks() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn React",
      description: "Practice React components",
      completed: false,
    },
    {
      id: 2,
      title: "Learn GitHub",
      description: "Practice Git commands",
      completed: true,
    },
  ]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function addTask(e) {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter task title");
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      description,
      completed: false,
    };

    setTasks([...tasks, newTask]);

    setTitle("");
    setDescription("");
  }

  function completeTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: true } : task,
      ),
    );
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  return (
    <div className="tasks-page">
      <h1>My Tasks</h1>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter task description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <input
          type="search"
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <h2>All Tasks ({tasks.length})</h2>

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onComplete={completeTask}
          onDelete={deleteTask}
        />
      ))}
    </div>
  );
}

export default Tasks;
