import { useState } from "react";
import { Alert, Button, Card, CardContent, Stack, TextField, Typography } from "@mui/material";
import SectionTitle from "../../components/common/SectionTitle";
export default function DatePlanner() {
  const [title,setTitle]=useState(""); const [date,setDate]=useState(""); const [place,setPlace]=useState(""); const [saved,setSaved]=useState(false);
  const submit=e=>{e.preventDefault();setSaved(true);};
  return <div className="page-shell"><SectionTitle eyebrow="Make a plan" title="Date planner" subtitle="Sketch out a thoughtful plan. This starter form is local-only; participant permissions and Firestore persistence must be added before real use."/><Card sx={{maxWidth:650}}><CardContent sx={{p:3}}><Stack component="form" spacing={2} onSubmit={submit}><TextField label="Plan title" required value={title} onChange={e=>setTitle(e.target.value)}/><TextField label="Date and time" type="datetime-local" required InputLabelProps={{shrink:true}} value={date} onChange={e=>setDate(e.target.value)}/><TextField label="General venue / area (avoid sharing a home address)" value={place} onChange={e=>setPlace(e.target.value)}/><Button type="submit" variant="contained">Save demo plan</Button>{saved&&<Alert severity="success">Demo plan created: {title}. It has not been saved to Firebase.</Alert>}</Stack></CardContent></Card></div>;
}
