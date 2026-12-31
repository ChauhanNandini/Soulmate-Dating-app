import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Alert, Button, Card, CardContent, Chip, Stack, TextField, Typography } from "@mui/material";
import { addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import { db } from "../../firebase/config";
import SectionTitle from "../../components/common/SectionTitle";

const EMPTY = { title: "", when: "", place: "", notes: "" };

export default function DatePlanner() {
  const uid = useSelector((s) => s.auth.user?.uid);
  const [plans, setPlans] = useState([]);
  const [f, setF] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState(db ? "" : "Firebase is not configured.");

  useEffect(() => {
    if (!db) return;
    return onSnapshot(query(collection(db, "users", uid, "plans"), orderBy("when")),
      (s) => setPlans(s.docs.map((d) => ({ id: d.id, ...d.data() }))), (e) => setError(e.message));
  }, [uid]);

  const reset = () => { setF(EMPTY); setEditing(null); };
  const save = async (e) => {
    e.preventDefault();
    if (!db) return;
    try {
      if (editing) await updateDoc(doc(db, "users", uid, "plans", editing), f);
      else await addDoc(collection(db, "users", uid, "plans"), f);
      toast.success(editing ? "Plan updated" : "Plan saved");
      reset();
    } catch (err) { toast.error(err.message); }
  };
  const field = (k, label, extra = {}) => <TextField label={label} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} {...extra} />;

  return (
    <div className="page-shell">
      <SectionTitle eyebrow="Make a plan" title="Date planner" subtitle="Your plans are private to your account." />
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <div className="cards">
        <Card><CardContent>
          <Stack component="form" spacing={2} onSubmit={save}>
            {field("title", "Plan title", { required: true })}
            {field("when", "Date and time", { type: "datetime-local", required: true, slotProps: { inputLabel: { shrink: true } } })}
            {field("place", "Public place", { required: true })}
            {field("notes", "Notes", { multiline: true, rows: 2 })}
            <Button type="submit" variant="contained">{editing ? "Update plan" : "Save plan"}</Button>
            {editing && <Button onClick={reset}>Cancel edit</Button>}
          </Stack>
        </CardContent></Card>
        {plans.map(({ id, ...p }) => (
          <Card key={id}><CardContent>
            <Chip size="small" label={new Date(p.when) > new Date() ? "Upcoming" : "Past"} color={new Date(p.when) > new Date() ? "primary" : "default"} />
            <Typography variant="h6" sx={{ mt: 1 }}>{p.title}</Typography>
            <Typography>{new Date(p.when).toLocaleString()}</Typography>
            <Typography>{p.place}</Typography>
            <Typography color="text.secondary">{p.notes}</Typography>
            <Button onClick={() => { setF({ ...EMPTY, ...p }); setEditing(id); }}>Edit</Button>
            <Button color="error" onClick={() => { if (editing === id) reset(); deleteDoc(doc(db, "users", uid, "plans", id)).catch((e) => toast.error(e.message)); }}>Delete</Button>
          </CardContent></Card>
        ))}
      </div>
    </div>
  );
}
