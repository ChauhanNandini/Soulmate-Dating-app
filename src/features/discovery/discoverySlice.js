import { createSlice } from "@reduxjs/toolkit";

const initialProfiles = [
  { id: "p1", name: "Aarav", age: 26, city: "Ahmedabad", intent: "Dating", interests: ["Travel", "Coffee", "Music"], about: "Weekend explorer, playlist curator and always looking for a new cafe.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900" },
  { id: "p2", name: "Meera", age: 24, city: "Ahmedabad", intent: "Both", interests: ["Books", "Art", "Hiking"], about: "Creative soul who loves slow mornings, art galleries and mountain air.", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900" },
  { id: "p3", name: "Kabir", age: 28, city: "Gandhinagar", intent: "Friendship", interests: ["Fitness", "Food", "Movies"], about: "Here to meet good people, discover great food and share movie recommendations.", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900" },
  { id: "p4", name: "Anaya", age: 25, city: "Ahmedabad", intent: "Dating", interests: ["Dance", "Travel", "Dogs"], about: "Dancer, dog person and believer in meaningful conversations.", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900" },
];

const slice = createSlice({
  name: "discovery",
  initialState: { profiles: initialProfiles, liked: [], passed: [], matches: [] },
  reducers: {
    likeProfile: (state, action) => {
      const id = action.payload;
      if (!state.liked.includes(id)) state.liked.push(id);
      if (id === "p2" || id === "p4") {
        if (!state.matches.includes(id)) state.matches.push(id);
      }
    },
    passProfile: (state, action) => {
      if (!state.passed.includes(action.payload)) state.passed.push(action.payload);
    },
    resetDiscovery: (state) => { state.liked = []; state.passed = []; },
  },
});
export const { likeProfile, passProfile, resetDiscovery } = slice.actions;
export default slice.reducer;
