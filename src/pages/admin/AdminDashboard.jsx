import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Alert, Card, CardContent, MenuItem, Stack, TextField, Typography } from "@mui/material";
import SectionTitle from "../../components/common/SectionTitle";
import { firebaseConfigured } from "../../firebase/config";
import { loadAdmin } from "../../features/admin/adminService";
const demo = {
  counts: { Members: 3, "Open reports": 1, "Pending verifications": 1, Suspended: 0 }, users: [
    { id: "a", name: "Sample admin", email: "admin@demo.test", role: "admin" },
    { id: "m", name: "Sample moderator", email: "mod@demo.test", role: "moderator" },
    { id: "u", name: "Sample member", email: "member@demo.test", role: "member" }]
};

export default function AdminDashboard() {
  const uid = useSelector((s) => s.auth.user.uid);
  const [data, setData] = useState(firebaseConfigured ? null : demo);
  const [error, setError] = useState("");
  const load = () => loadAdmin().then(setData).catch((e) => setError(e.message));
  useEffect(() => { if (firebaseConfigured) load(); }, []);
  async function change(id, role) {
    if (!firebaseConfigured) return setError("Demo mode: connect Firebase to change roles.");
    try { await setRole(id, role); await load(); } catch (e) { setError(e.message); }
  }
  return <div className="page-shell">
    <SectionTitle eyebrow="Platform overview" title="Admin dashboard" subtitle="Totals and user roles. Private chats are not shown." />
    {error && <Alert severity="warning">{error}</Alert>}
    {data && <>
      <div className="cards">{Object.entries(data.counts).map(([k, v]) => <Card key={k}><CardContent><Typography color="text.secondary">{k}</Typography><Typography variant="h4">{v}</Typography></CardContent></Card>)}</div>
      <Typography variant="h5" sx={{ my: 3 }}>Users and roles</Typography>
      <Stack spacing={2}>{data.users.map((u) => <Card key={u.id}><CardContent>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "space-between" }}>
          <div><Typography>{u.name || "No profile"}</Typography><Typography color="text.secondary">{u.email}</Typography></div>
          <TextField select size="small" label="Role" value={u.role} disabled={u.id === uid} onChange={(e) => change(u.id, e.target.value)} sx={{ minWidth: 160 }}>
            {["member", "moderator", "admin"].map((r) => <MenuItem key={r} value={r}>{r}</MenuItem>)}
          </TextField>
        </Stack>
      </CardContent></Card>)}</Stack>
    </>}
  </div>;
}
