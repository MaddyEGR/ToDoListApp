import { Card, CardContent, Checkbox, Typography } from "@mui/material";

const colors = {
  Trabajo: "#e3f2fd",
  Casa: "#e8f5e9",
  Negocios: "#fff3e0",
  Estudios: "#f3e5f5",
};

function TaskItem({
  task,
  toggleComplete,
  setSelectedTask,
  selectedTask,
}) {
  const isSelected = selectedTask?.id === task.id;

  return (
    <Card
      onClick={() => setSelectedTask(task)}
      sx={{
        mb: 1,
        cursor: "pointer",
        backgroundColor: colors[task.type] || "#fff",
        border: isSelected ? "2px solid #1976d2" : "1px solid #ddd",
        boxShadow: isSelected ? 6 : 1,
        transition: "all 0.2s ease",
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Checkbox
          checked={task.completed}
          onClick={(e) => e.stopPropagation()}
          onChange={() => toggleComplete(task.id)}
        />

        <Typography fontWeight={isSelected ? "bold" : "normal"}>
          {task.name} ({task.type})
        </Typography>
      </CardContent>
    </Card>
  );
}

export default TaskItem;