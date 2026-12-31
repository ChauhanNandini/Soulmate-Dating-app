import { Alert, Stack } from "@mui/material";

import SectionTitle from "../../components/common/SectionTitle";

export default function Notifications() {
  return (
    <div className="page-shell">
      <SectionTitle
        eyebrow="Stay in the loop"
        title="Notifications"
        subtitle="Your activity updates will appear here."
      />

      <Stack spacing={1.5}>
        <Alert severity="info">
          Welcome to Soulmate. Complete your profile to get started.
        </Alert>

        <Alert severity="success">
          Your demo space is ready to explore.
        </Alert>
      </Stack>
    </div>
  );
}