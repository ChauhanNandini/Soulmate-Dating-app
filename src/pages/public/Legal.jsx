import { useLocation } from "react-router-dom";

import { Typography } from "@mui/material";

const pages = {
  "/contact": [
    "Contact",
    "Add your support email here before launch.",
  ],

  "/privacy": [
    "Privacy Policy",
    "Draft placeholder. Describe what data you collect, why, how long you keep it and how members can delete it.",
  ],

  "/terms": [
    "Terms",
    "Draft placeholder. Members must be 18 or older. Add your conduct, moderation and account rules.",
  ],
};

export default function Legal() {
  const [title, body] = pages[useLocation().pathname];

  return (
    <div className="page-shell">
      <Typography
        variant="h2"
        sx={{ mb: 2 }}
      >
        {title}
      </Typography>

      <Typography>
        {body}
      </Typography>
    </div>
  );
}