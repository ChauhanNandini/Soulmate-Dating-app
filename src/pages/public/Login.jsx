import { useState } from "react";

import {
  Link as RouterLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { sendPasswordResetEmail } from "firebase/auth";

import { loginUser } from "../../features/auth/authSlice";
import SectionTitle from "../../components/common/SectionTitle";

import { auth } from "../../firebase/config";

import toast from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { loading, error, user } = useSelector((s) => s.auth);

  // Handle login
  const submit = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      loginUser({
        email,
        password,
      })
    );

    if (loginUser.fulfilled.match(result)) {
      toast.success("Welcome back!");

      navigate(location.state?.from || "/discover");
    }
  };

  // Handle password reset
  const reset = async () => {
    if (!email) {
      return toast.error("Enter your email first.");
    }

    try {
      await sendPasswordResetEmail(auth, email);

      toast.success(
        "If that account exists, a reset link is on its way."
      );
    } catch (e) {
      toast.error(e.message);
    }
  };

  return (
    <Box
      className="page-shell"
      sx={{ maxWidth: 520 }}
    >
      <Card>
        <CardContent sx={{ p: { xs: 3, md: 5 } }}>
          <SectionTitle
            eyebrow="Welcome back"
            title="Log in to Soulmate"
            subtitle="Pick up where your connections left off."
          />

          {/* Error message */}
          {error && (
            <Alert
              severity="error"
              sx={{ mb: 2 }}
            >
              {error}
            </Alert>
          )}

          {/* Signed-in message */}
          {user && (
            <Alert
              severity="success"
              sx={{ mb: 2 }}
            >
              You are already signed in.
            </Alert>
          )}

          <Box
            component="form"
            onSubmit={submit}
          >
            <Stack spacing={2}>
              <TextField
                label="Email address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <TextField
                label="Password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Log in"}
              </Button>

              <Button onClick={reset}>
                Forgot password?
              </Button>

              <Typography
                variant="body2"
                color="text.secondary"
                textAlign="center"
              >
                New to Soulmate?{" "}
                <RouterLink
                  to="/register"
                  style={{
                    color: "#7C3AED",
                    fontWeight: 700,
                  }}
                >
                  Create an account
                </RouterLink>
              </Typography>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}