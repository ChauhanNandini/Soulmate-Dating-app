import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Alert, Box, Button, Chip, Container, Stack, TextField, Typography } from "@mui/material";
import { addDoc, collection, doc, getDoc, onSnapshot, orderBy, query, serverTimestamp, where } from "firebase/firestore";
import { db } from "../../firebase/config";

export default function Chat() {
  const uid = useSelector((s) => s.auth.user?.uid);
  const [matches, setMatches] = useState([]);
  const [active, setActive] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const fail = (e) => setError(e.message);

  useEffect(() => {
    if (!db) return;
    return onSnapshot(query(collection(db, "matches"), where("users", "array-contains", uid)), async (snap) => {
      try {
        setMatches(await Promise.all(snap.docs.map(async (m) => {
          const other = m.data().users.find((u) => u !== uid);
          return { id: m.id, name: (await getDoc(doc(db, "profiles", other))).data()?.name || "Member" };
        })));
      } catch (e) { fail(e); }
    }, fail);
  }, [uid]);

  useEffect(() => {
    setMessages([]);
    if (!active) return;
    return onSnapshot(query(collection(db, "matches", active, "messages"), orderBy("at")), (s) => setMessages(s.docs.map((d) => ({ id: d.id, ...d.data() }))), fail);
  }, [active]);

  async function send(e) {
    e.preventDefault();
    const body = text.trim();
    if (!body) return;
    setText("");
    await addDoc(collection(db, "matches", active, "messages"), { from: uid, text: body, at: serverTimestamp() }).catch((err) => { setText(body); fail(err); });
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Your matches</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      {!matches.length && <Typography>No matches yet. Like a few people on the Dating page.</Typography>}
      <Stack direction="row" flexWrap="wrap" gap={1}>
        {matches.map((m) => <Chip key={m.id} label={m.name} color={active === m.id ? "primary" : "default"} onClick={() => setActive(m.id)} />)}
      </Stack>
      {active && (
        <>
          <Stack spacing={1} sx={{ my: 2, maxHeight: "50vh", overflowY: "auto" }}>
            {messages.map((m) => (
              <Box key={m.id} sx={{ alignSelf: m.from === uid ? "flex-end" : "flex-start", bgcolor: m.from === uid ? "#7c3aed" : "#fce7f3", color: m.from === uid ? "white" : "#2e1065", px: 2, py: 1, borderRadius: 3, maxWidth: "80%", overflowWrap: "anywhere" }}>
                {m.text}
                <Typography variant="caption" display="block">{m.at?.toDate().toLocaleString() || "Sending…"}</Typography>
              </Box>
            ))}
          </Stack>
          <Stack component="form" direction="row" spacing={1} onSubmit={send}>
            <TextField fullWidth label="Message" value={text} onChange={(e) => setText(e.target.value)} slotProps={{ htmlInput: { maxLength: 1000 } }} />
            <Button type="submit" variant="contained">Send</Button>
          </Stack>
        </>
      )}
    </Container>
  );
}
