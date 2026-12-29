import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loadFriends, sendRequest, setRequest } from "./friendsService";

export const fetchFriends = createAsyncThunk("friends/fetch", loadFriends);
export const sendFriendRequest = createAsyncThunk("friends/send", async ({ uid, to }, { dispatch }) => { await sendRequest(uid, to); await dispatch(fetchFriends(uid)); });
export const respondToRequest = createAsyncThunk("friends/respond", async ({ uid, request, status }, { dispatch }) => { await setRequest(request, status); await dispatch(fetchFriends(uid)); });

const slice = createSlice({
  name: "friends",
  initialState: { profiles: [], requests: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b) => {
    for (const t of [fetchFriends, sendFriendRequest, respondToRequest]) {
      b.addCase(t.pending, (s) => { s.loading = true; s.error = null; });
      b.addCase(t.rejected, (s, a) => { s.loading = false; s.error = a.error.message; });
      b.addCase(t.fulfilled, (s, a) => { s.loading = false; if (t === fetchFriends) Object.assign(s, a.payload); });
    }
  },
});
export default slice.reducer;
