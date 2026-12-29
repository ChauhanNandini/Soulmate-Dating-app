import { Alert } from "@mui/material";
import SectionTitle from "../../components/common/SectionTitle";
export default function ModeratorDashboard() {
  return <div className="page-shell"><SectionTitle eyebrow="Community care" title="Moderator dashboard" subtitle="A future queue for reviewing reports and verification requests."/><Alert severity="warning">This page is a UI placeholder. Moderator permissions and case review actions must be enforced on the server before use.</Alert></div>;
}
