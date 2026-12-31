import React, { useEffect, useMemo, useState } from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { store } from "./app/store";
import theme from "./theme/theme";
import "./style.css";

const read = () => localStorage.getItem("theme") || "light";

function Root() {
  const [mode, setMode] = useState(read);
  useEffect(() => {
    const update = () => setMode(read());
    window.addEventListener("themechange", update);
    return () => window.removeEventListener("themechange", update);
  }, []);
  const current = useMemo(() => mode === "light" ? theme : createTheme({
    palette: { mode: "dark", primary: { main: "#A78BFA" }, secondary: { main: "#EC4899" } },
    shape: theme.shape, typography: { fontFamily: theme.typography.fontFamily, button: { textTransform: "none", fontWeight: 600 } },
    components: theme.components,
  }), [mode]);
  return (
    <ThemeProvider theme={current}>
      <CssBaseline />
      {mode === "dark" && <style>{"body{background:#121212;color:#fff}"}</style>}
      <BrowserRouter><App /><Toaster position="top-center" /></BrowserRouter>
    </ThemeProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode><Provider store={store}><Root /></Provider></React.StrictMode>
);
