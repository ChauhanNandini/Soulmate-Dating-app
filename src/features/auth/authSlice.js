import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { auth, firebaseConfigured } from "../../firebase/config";

export const registerUser = createAsyncThunk("auth/register", async ({ name, email, password }, { rejectWithValue }) => {
  if (!firebaseConfigured) {
    // Local-only demo identity. This is not a real account and is not persisted.
    return { uid: "demo-user", email, displayName: name, demo: true };
  }
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName: name });
    return { uid: credential.user.uid, email: credential.user.email, displayName: name };
  } catch (error) { return rejectWithValue(error.message); }
});

export const loginUser = createAsyncThunk("auth/login", async ({ email, password }, { rejectWithValue }) => {
  if (!firebaseConfigured) {
    // Any non-empty email/password can be used for a temporary local UI demo.
    if (!email || !password) return rejectWithValue("Enter an email and password.");
    return { uid: "demo-user", email, displayName: email.split("@")[0], demo: true };
  }
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return { uid: credential.user.uid, email: credential.user.email, displayName: credential.user.displayName };
  } catch (error) { return rejectWithValue(error.message); }
});

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  if (firebaseConfigured) await signOut(auth);
});

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, ready: false, loading: false, error: null },
  reducers: {
    setUser: (state, action) => { state.user = action.payload; },
    setAuthReady: (state) => { state.ready = true; },
    clearAuthError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(registerUser.fulfilled, (s, a) => { s.loading = false; s.user = a.payload; })
      .addCase(registerUser.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(loginUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(loginUser.fulfilled, (s, a) => { s.loading = false; s.user = a.payload; })
      .addCase(loginUser.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(logoutUser.fulfilled, (s) => { s.user = null; });
  },
});
export const { setUser, setAuthReady, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
