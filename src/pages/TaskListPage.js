import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import TaskList from "../components/TaskList";
import TaskDetails from "../components/TaskDetails";
import { motion } from "framer-motion";

function TaskListPage({
  tasks,
  toggleComplete,
  selectedTask,
  setSelectedTask,
  deleteTask,
}) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Box sx={{ p: 2 }}>
        <Button onClick={() => navigate("/")}>⬅ Volver</Button>

        <Card sx={{ mt: 2, borderRadius: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Lista de tareas
            </Typography>

            {tasks.length === 0 ? (
              <Typography>No hay tareas registradas</Typography>
            ) : (
              <TaskList
                tasks={tasks}
                toggleComplete={toggleComplete}
                setSelectedTask={setSelectedTask}
              />
            )}

            <Box sx={{ mt: 3 }}>
              <Typography variant="h6">Detalle de tarea</Typography>

              {selectedTask ? (
                <TaskDetails
                  task={selectedTask}
                  deleteTask={deleteTask}
                />
              ) : (
                <Typography>Seleccione una tarea</Typography>
              )}
            </Box>
          </CardContent>
        </Card>
      </Box>
    </motion.div>
  );
}

export default TaskListPage;