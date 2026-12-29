import { createTheme } from "@mui/material/styles";
export default createTheme({
  palette: { primary: { main: "#7C3AED" }, secondary: { main: "#EC4899" }, background: { default: "#F8F7FC", paper: "#fff" }, text: { primary: "#241B35", secondary: "#6B617B" } },
  shape: { borderRadius: 12 },
  typography: { fontFamily: "Poppins, sans-serif", h1: { fontWeight: 700 }, h2: { fontWeight: 600, fontSize: "clamp(1.7rem,4vw,2.4rem)" }, button: { textTransform: "none", fontWeight: 600 } },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 999, paddingInline: 20 } } },
    MuiCard: { styleOverrides: { root: { borderRadius: 20, boxShadow: "0 10px 30px rgba(76,29,149,.09)" } } },
  },
});
