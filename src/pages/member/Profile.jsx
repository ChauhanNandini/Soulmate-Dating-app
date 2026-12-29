import { useSelector } from "react-redux";
import { Avatar, Card, CardContent, Stack, Typography, Chip } from "@mui/material";
import SectionTitle from "../../components/common/SectionTitle";
export default function Profile() {
  const user=useSelector(s=>s.auth.user);
  return <div className="page-shell"><SectionTitle eyebrow="Your space" title="My profile" subtitle="This starter profile shows the signed-in Firebase account. Full profile editing and photo upload are planned feature work."/><Card sx={{maxWidth:620}}><CardContent sx={{p:4}}><Stack direction="row" spacing={2} alignItems="center"><Avatar sx={{width:68,height:68,bgcolor:"primary.main"}}>{(user?.displayName||user?.email||"S")[0].toUpperCase()}</Avatar><Stack><Typography variant="h5" fontWeight={800}>{user?.displayName||"Soulmate member"}</Typography><Typography color="text.secondary">{user?.email}</Typography><Chip label="Member account" size="small" sx={{mt:1,width:"fit-content"}}/></Stack></Stack><Typography color="text.secondary" sx={{mt:3}}>Add your introduction, interests, connection intent and profile photos in the next profile-management development phase.</Typography></CardContent></Card></div>;
}
