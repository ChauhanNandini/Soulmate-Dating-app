import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Alert, Button, Card, CardContent, Stack, Typography } from "@mui/material";
import SectionTitle from "../../components/common/SectionTitle";
import { firebaseConfigured } from "../../firebase/config";
import * as safety from "../../features/safety/safetyService";

const demo = { reports: [{ id: "r1", targetUid: "x", category: "Harassment", description: "Sample report" }], checks: [{ id: "y" }], suspended: [], name: { x: "Sample member", y: "Sample applicant" } };

export default function ModeratorDashboard() {
  const uid = useSelector((s) => s.auth.user.uid);
  const [data, setData] = useState(firebaseConfigured ? null : demo);
  const [error, setError] = useState("");
  const load = () => safety.loadQueue().then(setData).catch((e) => setError(e.message));
  useEffect(() => { if (firebaseConfigured) load(); }, []);
  const button = (label, action) => <Button onClick={async () => {
    if (!firebaseConfigured) return setError("Demo mode: connect Firebase to save actions.");
    if (!window.confirm(`${label}?`)) return;
    try { await action(); await load(); } catch (e) { setError(e.message); }
  }}>{label}</Button>;
  const who = (id) => data.name[id] || "Member";
  const section = (title, items, render) => <><Typography variant="h5" sx={{ mt: 3, mb: 1 }}>{title} ({items.length})</Typography>
    {!items.length && <Typography color="text.secondary">Nothing to review.</Typography>}
    <Stack spacing={2}>{items.map((i) => <Card key={i.id}><CardContent>{render(i)}</CardContent></Card>)}</Stack></>;

  return <div className="page-shell">
    <SectionTitle eyebrow="Community care" title="Moderator dashboard" subtitle="Review reports and verification requests." />
    {error && <Alert severity="warning">{error}</Alert>}
    {data && <>
      {section("Reports", data.reports, (r) => <>
        <Typography>{who(r.targetUid)}: {r.category}</Typography><Typography color="text.secondary">{r.description}</Typography>
        {button("Suspend member", async () => { await safety.suspend(uid, r.targetUid); await safety.closeReport(uid, r.id, "RESOLVED"); })}
        {button("Dismiss report", () => safety.closeReport(uid, r.id, "DISMISSED"))}
      </>)}
      {section("Verification requests", data.checks, (c) => <>
        <Typography>{who(c.id)}</Typography>
        {button("Approve", () => safety.reviewCheck(uid, c.id, "APPROVED"))}
        {button("Reject", () => safety.reviewCheck(uid, c.id, "REJECTED"))}
      </>)}
      {section("Suspended members", data.suspended, (s) => <><Typography>{who(s.id)}</Typography>{button("Restore member", () => safety.restore(s.id))}</>)}
    </>}
  </div>;
}
