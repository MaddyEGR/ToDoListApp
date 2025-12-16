import {
  TextField,
  Button,
  MenuItem,
  Box,
  Typography
} from "@mui/material";

function TaskForm({
  name,
  setName,
  description,
  setDescription,
  type,
  setType,
  addTask,
}) {
  const isDisabled = !name || !description || !type;

  return (
    <Box
      sx={{
        maxWidth: 400,
        margin: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        backgroundColor: "#fff",
        padding: 3,
        borderRadius: 2,
        boxShadow: 3,
      }}
    >
      <Typography variant="h6" align="center">
        Agregar Tarea
      </Typography>

      <TextField
        label="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        fullWidth
      />

      <TextField
        label="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        multiline
        rows={3}
        fullWidth
      />

      <TextField
        select
        label="Tipo de tarea"
        value={type}
        onChange={(e) => setType(e.target.value)}
        helperText={!type ? "Seleccione una opción" : ""}
        fullWidth
      >
        <MenuItem value="">
          <em style={{ color: "gray" }}>Seleccione una opción</em>
        </MenuItem>
        <MenuItem value="Trabajo">Trabajo</MenuItem>
        <MenuItem value="Casa">Casa</MenuItem>
        <MenuItem value="Negocios">Negocios</MenuItem>
        <MenuItem value="Estudios">Estudios</MenuItem>
      </TextField>

      <Button
        variant="contained"
        size="large"
        disabled={isDisabled}
        onClick={addTask}
      >
        Agregar
      </Button>
    </Box>
  );
}

export default TaskForm;