import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Button, Card, CardContent, Chip, Container, LinearProgress, Stack, Typography } from "@mui/material";
import { fetchFriends, respondToRequest, sendFriendRequest } from "../../features/friends/friendsSlice";

export default function Friends() {
  const dispatch = useDispatch();
  const uid = useSelector((s) => s.auth.user?.uid);
  const { profiles, requests, loading, error } = useSelector((s) => s.friends);
  useEffect(() => { dispatch(fetchFriends(uid)); }, [dispatch, uid]);
  const act = (request, status, label) => <Button disabled={loading} onClick={() => dispatch(respondToRequest({ uid, request, status }))}>{label}</Button>;

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Make friends</Typography>
      {loading && <LinearProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {!loading && !profiles.length && <Typography>No one else has joined yet.</Typography>}
      <Stack spacing={2}>
        {profiles.map((p) => {
          const r = requests.find((x) => x.fromUid === p.id || x.toUid === p.id);
          return (
            <Card key={p.id}><CardContent>
              <Typography variant="h6">{p.name}, {p.age}</Typography>
              <Typography>{p.city}. {p.bio}</Typography>
              {!r && <Button disabled={loading} onClick={() => dispatch(sendFriendRequest({ uid, to: p.id }))}>Add friend</Button>}
              {r?.status === "PENDING" && (r.toUid === uid ? <>{act(r, "ACCEPTED", "Accept")}{act(r, "DECLINED", "Decline")}</> : act(r, "CANCELLED", "Cancel request"))}
              {r && r.status !== "PENDING" && <Chip label={r.status.toLowerCase()} />}
            </CardContent></Card>
          );
        })}
      </Stack>
    </Container>
  );
}
