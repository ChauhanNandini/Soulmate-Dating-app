import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  Container,
  MenuItem,
  Stack,
  TextField,
  Typography,
  Alert,
} from "@mui/material";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, writeBatch, Timestamp } from "firebase/firestore";
import { auth, db, firebaseConfigured } from "../../firebase/config";

const ageFrom = (d) => {
  const b = new Date(`${d}T00:00:00`);
  const n = new Date();
  let a = n.getFullYear() - b.getFullYear();
  if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--;
  return a;
};

export default function Register() {
  const go = useNavigate();
  const [f, setF] = useState({
    name: "",
    email: "",
    password: "",
    dob: "",
    gender: "",
    seeking: "",
    city: "",
    bio: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const field = (k, label, extra = {}) => (
    <TextField
      required
      label={label}
      value={f[k]}
      onChange={(e) => setF({ ...f, [k]: e.target.value })}
      {...extra}
    />
  );

  const pick = (k, label, options) =>
    field(k, label, {
      select: true,
      children: options.map((o) => (
        <MenuItem key={o} value={o}>
          {o}
        </MenuItem>
      )),
    });

  async function submit(e) {
    e.preventDefault();
    if (!firebaseConfigured) {
      return setError("Firebase is not configured. Check your .env file.");
    }

    const age = ageFrom(f.dob);
    if (!(age >= 18)) {
      return setError("You must be 18 or older to join.");
    }

    setBusy(true);
    setError("");

    try {
      const user =
        auth.currentUser ||
        (await createUserWithEmailAndPassword(auth, f.email.trim(), f.password))
          .user;

      const dobDate = new Date(`${f.dob}T00:00:00`);
      const batch = writeBatch(db);

      batch.set(doc(db, "users", user.uid), {
        email: user.email,
        dob: Timestamp.fromDate(dobDate),
      });

      batch.set(doc(db, "profiles", user.uid), {
        name: f.name.trim(),
        age,
        gender: f.gender,
        seeking: f.seeking,
        city: f.city.trim(),
        bio: f.bio.trim(),
      });

      await batch.commit();
      go("/dating");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Container maxWidth="sm" sx={{ py: 5 }}>
      <Stack component="form" spacing={2} onSubmit={submit}>
        <Typography variant="h4">Create your profile</Typography>
        {error && <Alert severity="error">{error}</Alert>}
        {field("name", "Full name")}
        {field("email", "Email", { type: "email" })}
        {field("password", "Password", { type: "password" })}
        {field("dob", "Date of birth", {
          type: "date",
          slotProps: { inputLabel: { shrink: true } },
        })}
        {pick("gender", "I am", ["Woman", "Man", "Non-binary"])}
        {pick("seeking", "I want to meet", [
          "Woman",
          "Man",
          "Non-binary",
          "Everyone",
        ])}
        {field("city", "City")}
        {field("bio", "About you", { multiline: true, rows: 3 })}
        <Button type="submit" variant="contained" size="large" disabled={busy}>
          {busy ? "Creating…" : "Create profile"}
        </Button>
      </Stack>
    </Container>
  );
}