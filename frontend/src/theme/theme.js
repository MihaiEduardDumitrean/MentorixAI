import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#2563eb",
    },

    secondary: {
      main: "#7c3aed",
    },

    background: {
      default: "#0f172a",
      paper: "#1e293b",
    },

    text: {
      primary: "#ffffff",
      secondary: "#94a3b8",
    },
  },

  shape: {
    borderRadius: 12,
  },

  typography: {
    fontFamily: `"Inter", "Roboto", "Helvetica", sans-serif`,
  },
});

export default theme;