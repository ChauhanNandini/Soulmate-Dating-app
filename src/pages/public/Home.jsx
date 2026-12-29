import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { Box, Button, Card, CardContent, Container, Stack, Typography } from "@mui/material";
import ProfileCard from "../../components/profile/ProfileCard";

const Block = ({ title, note, children, id }) => <Container component="section" id={id} sx={{ py: { xs: 6, md: 9 } }}><Typography variant="h2" sx={{ mb: 1 }}>{title}</Typography>{note && <Typography color="text.secondary">{note}</Typography>}<Box sx={{ mt: 3 }}>{children}</Box></Container>;
const Cards = ({ items }) => <div className="cards">{items.map(([t, b]) => <Card key={t}><CardContent sx={{ p: 3 }}><Typography variant="h6" gutterBottom>{t}</Typography><Typography color="text.secondary">{b}</Typography></CardContent></Card>)}</div>;

export default function Home() {
  const profiles = useSelector((s) => s.discovery.profiles);
  return (
    <>
      <Box sx={{ minHeight: "78vh", display: "flex", alignItems: "center", color: "#fff", background: 'linear-gradient(90deg,rgba(46,16,101,.9),rgba(124,58,237,.35)), url("https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1800") center/cover, #4C1D95' }}>
        <Container>
          <Typography variant="h1" sx={{ fontSize: "clamp(2.4rem,7vw,4.6rem)", maxWidth: 720 }}>Meet someone who gets you</Typography>
          <Typography sx={{ mt: 2, maxWidth: 520 }}>Dating and friendship for adults 18 and over. You choose what you’re looking for.</Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 4 }}>
            <Button component={Link} to="/register" variant="contained" color="secondary" size="large">Join now</Button>
            <Button component="a" href="#featured" variant="outlined" color="inherit" size="large">See sample profiles</Button>
          </Stack>
        </Container>
      </Box>
      <Block title="How it works"><Cards items={[["1. Create profile", "Add your interests and what you’re looking for."], ["2. Discover", "Browse people who share them."], ["3. Match", "Like each other, or accept a friend request."], ["4. Connect", "Start chatting."]]} /></Block>
      <Block id="featured" title="Featured profiles" note="Demo content. These are sample profiles, not real members."><div className="cards">{profiles.map((p) => <ProfileCard key={p.id} profile={p} />)}</div></Block>
      <Block id="about" title="Why Soulmate"><Cards items={[["Privacy", "Profiles show a general location, not your address."], ["Real people", "Profile verification is planned to help you know who you’re talking to."], ["Meaningful connections", "Chat opens only after both people say yes."]]} /></Block>
      <Block title="Your safety" note="These tools are being built. The buttons on sample profiles are a preview."><Cards items={[["Block", "Stop someone from reaching you."], ["Report", "Flag behaviour that feels wrong."], ["Moderation", "Moderators review reported profiles."]]} /></Block>
      <Block title="Testimonials" note="Demo content. These quotes are invented examples."><Cards items={[["Sample: Riya", "“We bonded over books before our first coffee.”"], ["Sample: Dev", "“I moved cities and found a hiking group.”"]]} /></Block>
    </>
  );
}
