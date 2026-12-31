import { Stack, Typography } from "@mui/material";

export default function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <Stack spacing={0.8} sx={{ mb: 3 }}>
      <Typography className="eyebrow">
        {eyebrow}
      </Typography>

      <Typography
        variant="h3"
        sx={{
          fontWeight: 800,
          fontSize: {
            xs: 28,
            md: 38,
          },
        }}
      >
        {title}
      </Typography>

      {subtitle && (
        <Typography color="text.secondary" maxWidth={650}>
          {subtitle}
        </Typography>
      )}
    </Stack>
  );
}