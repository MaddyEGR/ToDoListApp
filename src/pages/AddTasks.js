import { motion } from "framer-motion";
import {
  Box, Button, TextField, MenuItem,
  Typography, Card, CardContent
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddTasks({ addTask }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("");

  const handleAdd = () => {
    if (!name || !description || !type) return;

    addTask({
      id: Date.now(),
      name,
      description,
      type,
      completed: false,
    });

    navigate("/tasks");
  };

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
              Agregar tarea
            </Typography>

            <TextField
              fullWidth
              label="Nombre"
              margin="normal"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <TextField
              fullWidth
              label="Descripción"
              multiline
              rows={3}
              margin="normal"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <TextField
              fullWidth
              select
              label="Tipo"
              margin="normal"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <MenuItem value="">Seleccione una opción</MenuItem>
              <MenuItem value="Trabajo">Trabajo</MenuItem>
              <MenuItem value="Casa">Casa</MenuItem>
              <MenuItem value="Negocios">Negocios</MenuItem>
              <MenuItem value="Estudios">Estudios</MenuItem>
            </TextField>

            <Button
              fullWidth
              variant="contained"
              sx={{ mt: 2 }}
              onClick={handleAdd}
            >
              Guardar tarea
            </Button>
          </CardContent>
        </Card>
      </Box>
    </motion.div>
  );
}

export default AddTasks;