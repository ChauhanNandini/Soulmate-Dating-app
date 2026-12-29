import { Grid, Card, CardContent, Typography, Alert } from "@mui/material";
import SectionTitle from "../../components/common/SectionTitle";
export default function AdminDashboard() {
  return <div className="page-shell"><SectionTitle eyebrow="Platform overview" title="Admin dashboard" subtitle="Administrative tools are a planned secure module."/><Alert severity="warning" sx={{mb:2}}>Demo dashboard only. This route is not yet protected by Firebase custom claims. Do not use it for real administration.</Alert><Grid container spacing={2}>{[["Members","—"],["Pending reports","—"],["Verifications","—"],["Active matches","—"]].map(([label,value])=><Grid item xs={6} md={3} key={label}><Card><CardContent><Typography color="text.secondary">{label}</Typography><Typography variant="h4" fontWeight={800}>{value}</Typography></CardContent></Card></Grid>)}</Grid></div>;
}
