import { useSelector } from "react-redux";

import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Chip,
} from "@mui/material";

import SectionTitle from "../../components/common/SectionTitle";

export default function Matches() {
  const { profiles, matches } = useSelector((s) => s.discovery);

  const items = profiles.filter((p) => matches.includes(p.id));

  return (
    <div className="page-shell">
      <SectionTitle
        eyebrow="Mutual interest"
        title="Your matches"
        subtitle="When two people express interest, a match can begin a conversation."
      />

      <Grid container spacing={2}>
        {items.length ? (
          items.map((p) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={p.id}
            >
              <Card>
                <CardMedia
                  component="img"
                  height="230"
                  image={p.image}
                />

                <CardContent>
                  <Typography fontWeight={800}>
                    {p.name}, {p.age}
                  </Typography>

                  <Chip
                    label="Matched (demo)"
                    color="success"
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </CardContent>
              </Card>
            </Grid>
          ))
        ) : (
          <Grid item>
            <Typography color="text.secondary">
              No demo matches yet. Visit Dating and like a profile.
            </Typography>
          </Grid>
        )}
      </Grid>
    </div>
  );
}