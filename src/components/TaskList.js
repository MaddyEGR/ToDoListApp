import TaskItem from "./TaskItem";

function TaskList({
  tasks = [],
  toggleComplete,
  setSelectedTask,
  deleteTask,
}) {
  return (
    <>
      <h3>Lista de tareas</h3>

      {tasks.length === 0 && (
        <p>No hay tareas registradas</p>
      )}

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleComplete={toggleComplete}
          setSelectedTask={setSelectedTask}
          deleteTask={deleteTask}
        />
      ))}
    </>
  );
}

export default TaskList;