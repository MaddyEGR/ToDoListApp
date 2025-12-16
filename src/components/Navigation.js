import {
  BottomNavigation,
  BottomNavigationAction,
  Paper,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import AddIcon from "@mui/icons-material/Add";
import ListIcon from "@mui/icons-material/List";
import { useNavigate, useLocation } from "react-router-dom";

function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Paper
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: "linear-gradient(90deg, #43cea2, #185a9d)",
      }}
      elevation={8}
    >
      <BottomNavigation
        showLabels
        value={location.pathname}
        onChange={(event, newValue) => navigate(newValue)}
        sx={{
          background: "transparent",
        }}
      >
        <BottomNavigationAction
          label="Home"
          value="/"
          icon={<HomeIcon />}
          sx={{
            color: "rgba(255,255,255,0.7)",
            "&.Mui-selected": {
              color: "#fff",
            },
          }}
        />

        <BottomNavigationAction
          label="Agregar"
          value="/add"
          icon={<AddIcon />}
          sx={{
            color: "rgba(255,255,255,0.7)",
            "&.Mui-selected": {
              color: "#fff",
            },
          }}
        />

        <BottomNavigationAction
          label="Tareas"
          value="/tasks"
          icon={<ListIcon />}
          sx={{
            color: "rgba(255,255,255,0.7)",
            "&.Mui-selected": {
              color: "#fff",
            },
          }}
        />
      </BottomNavigation>
    </Paper>
  );
}

export default Navigation;