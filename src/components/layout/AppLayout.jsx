import { useState } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Box, Button, Typography, Stack, Container, Drawer, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../../features/auth/authSlice";

export default function AppLayout() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const links = [["Discover", "/discover"], ["Dating", "/dating"], ["Friendship", "/friends"], ["About", "/#about"], ...(user ? [["Chat", "/chat"], ["My profile", "/profile"]] : [["Login", "/login"]])];
  const nav = <>
    {links.map(([l, to]) => <Button key={to} component={Link} to={to} color="inherit" onClick={() => setOpen(false)}>{l}</Button>)}
    {user ? <Button variant="contained" onClick={async () => { setOpen(false); await dispatch(logoutUser()); navigate("/"); }}>Log out</Button>
      : <Button component={Link} to="/register" variant="contained" onClick={() => setOpen(false)}>Join now</Button>}
  </>;
  return (
    <>
      <AppBar position="sticky" color="inherit" sx={{ boxShadow: "0 2px 14px rgba(76,29,149,.08)" }}>
        <Container><Toolbar disableGutters sx={{ minHeight: 72 }}>
          <Stack component={Link} to="/" direction="row" spacing={1} sx={{ mr: "auto", alignItems: "center", color: "primary.main" }}><FavoriteRoundedIcon color="secondary" /><Typography sx={{ fontWeight: 700, fontSize: 24 }}>soulmate</Typography></Stack>
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>{nav}</Box>
          <IconButton aria-label="Open menu" onClick={() => setOpen(true)} sx={{ display: { md: "none" } }}><MenuIcon /></IconButton>
        </Toolbar></Container>
      </AppBar>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}><Stack spacing={1} sx={{ p: 3, width: 240 }}>{nav}</Stack></Drawer>
      <Box component="main" sx={{ minHeight: "70vh" }}><Outlet /></Box>
      <Box component="footer" sx={{ py: 5, bgcolor: "#2E1065", color: "#fff" }}>
        <Container>
          <Stack direction="row" sx={{ flexWrap: "wrap", gap: 3, mb: 2 }}>
            {[["About", "/#about"], ["Contact", "/contact"], ["Privacy Policy", "/privacy"], ["Terms", "/terms"]].map(([l, to]) => <Link key={to} to={to}>{l}</Link>)}
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://x.com" target="_blank" rel="noreferrer">X</a>
          </Stack>
          <Typography variant="body2">© {new Date().getFullYear()} Soulmate. 18+ only.</Typography>
        </Container>
      </Box>
    </>
  );
}
