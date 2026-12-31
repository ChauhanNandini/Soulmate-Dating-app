import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Alert, Avatar, Button, Card, CardContent, LinearProgress, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { db } from "../../firebase/config";
import SectionTitle from "../../components/common/SectionTitle";

const KEYS = ["name", "gender", "seeking", "city", "bio", "interests", "photo"];

// Shrinks the photo so it fits inside the Firestore document
const shrink = async (file) => {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 400 / Math.max(img.width, img.height));
  const canvas = Object.assign(document.createElement("canvas"), { width: img.width * scale, height: img.height * scale });
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.75);
};

export default function Profile() {
  const uid = useSelector((s) => s.auth.user?.uid);
  const [f, setF] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!db) return setError("Firebase is not configured.");
    getDoc(doc(db, "profiles", uid))
      .then((s) => (s.exists() ? setF(s.data()) : setError("No profile found. Create it on the Register page.")))
      .catch((e) => setError(e.message));
  }, [uid]);

  if (!f) return <div className="page-shell">{error ? <Alert severity="error">{error}</Alert> : <LinearProgress />}</div>;

  const set = (k, v) => setF((old) => ({ ...old, [k]: v }));
  const field = (k, label, extra = {}) => <TextField label={label} value={f[k] || ""} onChange={(e) => set(k, e.target.value)} {...extra} />;
  const pick = (k, label, options) => field(k, label, { select: true, children: options.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>) });
  const done = Math.round((KEYS.filter((k) => f[k]).length / KEYS.length) * 100);

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await updateDoc(doc(db, "profiles", uid), Object.fromEntries(KEYS.map((k) => [k, f[k] || ""])));
      toast.success("Profile saved");
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  };

  return (
    <div className="page-shell">
      <SectionTitle eyebrow="Your space" title="My profile" subtitle={`Profile ${done}% complete`} />
      <LinearProgress variant="determinate" value={done} sx={{ mb: 3, maxWidth: 620 }} />
      <Card sx={{ maxWidth: 620 }}><CardContent sx={{ p: 3 }}>
        <Stack component="form" spacing={2} onSubmit={save}>
          <Avatar src={f.photo} sx={{ width: 110, height: 110 }}>{f.name?.[0]}</Avatar>
          <Button component="label" variant="outlined">
            Choose photo
            <input hidden type="file" accept="image/*" onChange={(e) => e.target.files[0] && shrink(e.target.files[0]).then((v) => set("photo", v)).catch(() => toast.error("Could not read that image"))} />
          </Button>
          {field("name", "Name", { required: true })}
          {pick("gender", "I am", ["Woman", "Man", "Non-binary"])}
          {pick("seeking", "I want to meet", ["Woman", "Man", "Non-binary", "Everyone"])}
          {field("city", "City", { required: true })}
          {field("interests", "Interests (separated by commas)")}
          {field("bio", "About you", { multiline: true, rows: 3 })}
          <Typography variant="body2" color="text.secondary">Age: {f.age} (set from your date of birth)</Typography>
          <Button type="submit" variant="contained" disabled={busy}>{busy ? "Saving…" : "Save profile"}</Button>
        </Stack>
      </CardContent></Card>
    </div>
  );
}
