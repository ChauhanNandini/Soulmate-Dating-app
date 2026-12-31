import {
  Alert,
  Card,
  CardContent,
  Stack,
  Typography,
} from "@mui/material";

import SectionTitle from "../../components/common/SectionTitle";

export default function Settings() {
  return (
    <div className="page-shell">
      <SectionTitle
        eyebrow="Your control"
        title="Settings & safety"
        subtitle="Privacy and safety controls are essential to a healthy community."
      />

      <Stack spacing={2}>
        <Alert severity="warning">
          Block/report actions, account deletion and privacy preferences need
          secure Firebase workflows before launch.
        </Alert>

        <Card>
          <CardContent>
            <Typography fontWeight={800}>
              Safety guidelines
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              Never share passwords, financial details or your home address
              with someone you have just met. Meet in a public place and
              tell someone you trust about your plans.
            </Typography>
          </CardContent>
        </Card>
      </Stack>
    </div>
  );
}