function TaskDetails({ task, deleteTask }) {
  if (!task) {
    return <p>Seleccione una tarea</p>;
  }

  return (
    <div className="detail">
      <p><b>Nombre:</b> {task.name}</p>
      <p><b>Descripción:</b> {task.description}</p>
      <p><b>Tipo:</b> {task.type}</p>
      <p><b>Estado:</b> {task.completed ? "Completada" : "Pendiente"}</p>

      <button onClick={() => deleteTask(task.id)}>
        Eliminar
      </button>
    </div>
  );
}

export default TaskDetails;