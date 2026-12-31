import { Link } from "react-router-dom";

import {
  Button,
  Typography,
} from "@mui/material";

export default function Unauthorized() {
  return (
    <div className="page-shell">
      <Typography
        variant="h4"
        gutterBottom
      >
        You don’t have access to this page
      </Typography>

      <Button
        component={Link}
        to="/"
        variant="contained"
      >
        Go to home
      </Button>
    </div>
  );
}