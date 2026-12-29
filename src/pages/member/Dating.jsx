import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Alert, Button, Card, CardContent, CircularProgress, Container, Stack, Typography } from "@mui/material";
import { collection, doc, getDoc, getDocs, query, setDoc, where } from "firebase/firestore";
import { db } from "../../firebase/config";

const wants = (a, b) => a.seeking === "Everyone" || a.seeking === b.gender;

export default function Dating() {
  const uid = useSelector((s) => s.auth.user?.uid);
  const [queue, setQueue] = useState(null);
  const [match, setMatch] = useState("");
  const [error, setError] = useState("");
  const [dx, setDx] = useState(0);
  const start = useRef(null);
  const busy = useRef(false);

  useEffect(() => {
    if (!db) return setError("Firebase is not configured.");
    (async () => {
      const me = (await getDoc(doc(db, "profiles", uid))).data();
      if (!me) return setError("Your profile is missing. Complete it on the Register page.");
      const seen = new Set((await getDocs(query(collection(db, "likes"), where("from", "==", uid)))).docs.map((d) => d.data().to));
      const all = (await getDocs(collection(db, "profiles"))).docs.map((d) => ({ id: d.id, ...d.data() }));
      setQueue(all.filter((p) => p.id !== uid && !seen.has(p.id) && wants(me, p) && wants(p, me)));
    })().catch((e) => setError(e.message));
  }, [uid]);

  async function swipe(liked) {
    const p = queue[0];
    if (busy.current) return;
    busy.current = true; setError("");
    try {
      await setDoc(doc(db, "likes", `${uid}_${p.id}`), { from: uid, to: p.id, liked });
      if (liked && (await getDoc(doc(db, "likes", `${p.id}_${uid}`))).data()?.liked) {
        const users = [uid, p.id].sort();
        // If the other person created the match first, this write is refused, which is fine.
        await setDoc(doc(db, "matches", users.join("_")), { users }).catch(() => {});
        setMatch(p.name);
      }
      setQueue((q) => q.slice(1));
    } catch (e) { setError(e.message); }
    busy.current = false; setDx(0);
  }

  const p = queue?.[0];
  return (
    <Container maxWidth="xs" sx={{ py: 4, textAlign: "center", overflow: "hidden" }}>
      {error && <Alert severity="error">{error}</Alert>}
      {match && <Alert severity="success" action={<Button component={Link} to="/chat">Chat</Button>}>It’s a match with {match}!</Alert>}
      {!queue && !error && <CircularProgress />}
      {queue && !p && <Typography>No new people right now. Check back later.</Typography>}
      {p && (
        <>
          <Card
            onPointerDown={(e) => { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
            onPointerMove={(e) => start.current !== null && setDx(e.clientX - start.current)}
            onPointerUp={() => { start.current = null; Math.abs(dx) > 100 ? swipe(dx > 0) : setDx(0); }}
            onPointerCancel={() => { start.current = null; setDx(0); }}
            sx={{ my: 2, minHeight: 360, display: "grid", alignContent: "end", color: "white", borderRadius: 6, cursor: "grab", touchAction: "pan-y", userSelect: "none", background: "linear-gradient(160deg,#f9a8d4,#7c3aed 60%,#2e1065)", transform: `perspective(900px) translateX(${dx}px) rotateY(${dx / 12}deg) rotate(${dx / 25}deg)`, transition: dx ? "none" : "transform .25s" }}
          >
            <CardContent>
              <Typography variant="h4">{p.name}, {p.age}</Typography>
              <Typography>{p.city}</Typography>
              <Typography sx={{ mt: 1 }}>{p.bio}</Typography>
            </CardContent>
          </Card>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button variant="outlined" onClick={() => swipe(false)}>Pass</Button>
            <Button variant="contained" onClick={() => swipe(true)}>Like</Button>
          </Stack>
        </>
      )}
    </Container>
  );
}
