import { useState } from "react";
import { Box, Button, Card, CardContent, Chip, Dialog, DialogContent, DialogTitle, IconButton, LinearProgress, Menu, MenuItem, Skeleton, Stack, Typography } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import toast from "react-hot-toast";

const completion = (p) => Math.round(["name", "age", "city", "about", "image", "intent", "interests"].filter((k) => p[k]?.length || typeof p[k] === "number").length / 7 * 100);

export default function ProfileCard({ profile: p, onLike, onPass }) {
  const [loaded, setLoaded] = useState(false);
  const [anchor, setAnchor] = useState(null);
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState("");
  if (gone) return <Card sx={{ p: 3, textAlign: "center" }}><Typography>{p.name} {gone}.</Typography><Button onClick={() => setGone("")}>Undo</Button></Card>;
  const hide = (word, cb) => { setAnchor(null); setGone(word); cb?.(); toast(`${p.name} ${word} (demo only)`); };
  const tags = <Stack direction="row" sx={{ flexWrap: "wrap", gap: 1 }}>{p.interests.map((t) => <Chip key={t} size="small" label={t} />)}</Stack>;
  return (
    <Card>
      <Box sx={{ position: "relative", aspectRatio: "4 / 5" }}>
        {!loaded && <Skeleton variant="rectangular" sx={{ position: "absolute", inset: 0, height: "100%" }} />}
        <Box component="img" src={p.image} alt={`${p.name}'s profile`} onLoad={() => setLoaded(true)} onError={() => setLoaded(true)} sx={{ width: "100%", height: "100%", objectFit: "cover", position: "relative" }} />
        <IconButton aria-label="Report or block" onClick={(e) => setAnchor(e.currentTarget)} sx={{ position: "absolute", top: 8, right: 8, bgcolor: "#fffd", "&:hover": { bgcolor: "#fff" } }}><MoreVertIcon /></IconButton>
        <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
          <MenuItem onClick={() => hide("reported")}>Report</MenuItem>
          <MenuItem onClick={() => hide("blocked")}>Block</MenuItem>
        </Menu>
      </Box>
      <CardContent sx={{ display: "grid", gap: 1.5 }}>
        <Typography variant="h6">{p.name}, {p.age}</Typography>
        <Typography variant="body2" color="text.secondary">{p.city} | {p.intent === "Both" ? "Dating and friendship" : p.intent}</Typography>
        <Typography variant="body2" sx={{ minHeight: 60 }}>{p.about}</Typography>
        {tags}
        <Box><Typography variant="caption">Profile {completion(p)}% complete</Typography><LinearProgress variant="determinate" value={completion(p)} /></Box>
        <Stack direction="row" spacing={1}>
          <Button fullWidth variant="outlined" onClick={() => hide("passed", onPass)}>Pass</Button>
          <Button fullWidth variant="contained" color="secondary" onClick={() => { onLike?.(); toast.success(`You liked ${p.name} (demo)`); }}>Like</Button>
        </Stack>
        <Button onClick={() => setOpen(true)}>View profile</Button>
      </CardContent>
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{p.name}, {p.age}</DialogTitle>
        <DialogContent><Typography sx={{ mb: 2 }}>{p.about}</Typography>{tags}<Button sx={{ mt: 2 }} onClick={() => setOpen(false)}>Close</Button></DialogContent>
      </Dialog>
    </Card>
  );
}
