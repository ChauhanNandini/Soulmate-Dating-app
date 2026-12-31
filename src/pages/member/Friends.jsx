
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {Alert,Button, Card,CardContent,Chip,Container,LinearProgress,Stack,Typography,} from "@mui/material";

import {
  fetchFriends,
  respondToRequest,
  sendFriendRequest,
} from "../../features/friends/friendsSlice";

import { submitReport } from "../../features/safety/safetyService";

export default function Friends() {
  const dispatch = useDispatch();

  const uid = useSelector((state) => state.auth.user?.uid);

  const {
    profiles = [],
    requests = [],
    loading,
    error,
  } = useSelector((state) => state.friends);

  useEffect(() => {
    if (uid) {
      dispatch(fetchFriends(uid));
    }
  }, [dispatch, uid]);

  const act = (request, status, label) => (
    <Button
      disabled={loading}
      onClick={() =>
        dispatch(respondToRequest({ uid, request, status }))
      }
    >
      {label}
    </Button>
  );

  async function report(to) {
    const reason = window.prompt(
      "What happened? Our moderators will review it."
    );

    if (!reason?.trim()) return;

    try {
      await submitReport(
        uid,
        to,
        "Member report",
        reason.trim().slice(0, 500)
      );

      window.alert("Report sent successfully.");
    } catch (error) {
      window.alert(error.message);
    }
  }

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Make friends
      </Typography>

      {loading && <LinearProgress />}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && profiles.length === 0 && (
        <Typography>No one else has joined yet.</Typography>
      )}

      <Stack spacing={2}>
        {profiles.map((p) => {
          const request = requests.find(
            (x) => x.fromUid === p.id || x.toUid === p.id
          );

          return (
            <Card key={p.id}>
              <CardContent>
                <Typography variant="h6">
                  {p.name}, {p.age}
                </Typography>

                <Typography>
                  {p.city}. {p.bio}
                </Typography>

                {!request && (
                  <Button
                    disabled={loading || !uid}
                    onClick={() =>
                      dispatch(
                        sendFriendRequest({
                          uid,
                          to: p.id,
                        })
                      )
                    }
                  >
                    Add friend
                  </Button>
                )}

                {request?.status === "PENDING" &&
                  (request.toUid === uid ? (
                    <>
                      {act(request, "ACCEPTED", "Accept")}
                      {act(request, "DECLINED", "Decline")}
                    </>
                  ) : (
                    act(request, "CANCELLED", "Cancel request")
                  ))}

                {request && request.status !== "PENDING" && (
                  <Chip label={request.status.toLowerCase()} />
                )}

                <Button
                  color="error"
                  disabled={!uid || loading}
                  onClick={() => report(p.id)}
                >
                  Report
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </Stack>
    </Container>
  );
}
