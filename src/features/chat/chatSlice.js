import { createSlice } from "@reduxjs/toolkit";
const chatSlice = createSlice({
  name: "chat",
  initialState: { messages: [
    { id: 1, from: "them", text: "Hey! How has your week been?", time: "10:32 AM" },
    { id: 2, from: "me", text: "Pretty good! Found a lovely new coffee place.", time: "10:34 AM" },
    { id: 3, from: "them", text: "That sounds great. What's it called?", time: "10:35 AM" },
  ] },
  reducers: {
    addMessage: (state, action) => { state.messages.push({ id: Date.now(), ...action.payload, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }); },
  },
});
export const { addMessage } = chatSlice.actions;
export default chatSlice.reducer;
