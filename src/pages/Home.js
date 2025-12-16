import { Box, Button, Typography, Card, CardContent } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function Home({ pending, completed }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pb: 8,                     
        }}
      >
        <Card sx={{ p: 3, width: "100%", maxWidth: 400 }}>
          <CardContent>
            <Typography variant="h4" align="center" gutterBottom>
              To-Do List App
            </Typography>

            <Typography align="center">
              Tareas pendientes: {pending}
            </Typography>

            <Typography align="center">
              Tareas completadas: {completed}
            </Typography>

            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 3 }}
              onClick={() => navigate("/add")}
            >
              Agregar tarea
            </Button>

            <Button
              variant="contained"
              fullWidth
              sx={{ mt: 2 }}
              onClick={() => navigate("/tasks")}
            >
              Ver tareas
            </Button>
          </CardContent>
        </Card>
      </Box>
    </motion.div>
  );
}

export default Home;