import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/Home";
import AddTasks from "./pages/AddTasks";
import TaskListPage from "./pages/TaskListPage";
import Navigation from "./components/Navigation";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);

  // Cargar desde localStorage
  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  // Guardar en localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    if (selectedTask?.id === id) setSelectedTask(null);
  };

  const pending = tasks.filter(t => !t.completed).length;
  const completed = tasks.filter(t => t.completed).length;

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Home pending={pending} completed={completed} />}
        />

        <Route
          path="/add"
          element={<AddTasks addTask={addTask} />}
        />

        <Route
          path="/tasks"
          element={
            <TaskListPage
              tasks={tasks}
              toggleComplete={toggleComplete}
              selectedTask={selectedTask}
              setSelectedTask={setSelectedTask}
              deleteTask={deleteTask}
            />
          }
        />
      </Routes>

      <Navigation />
    </BrowserRouter>
  );
}

export default App;