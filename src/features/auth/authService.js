// Keep Firebase Authentication calls in the auth slice/service layer.
// Add profile-document creation in a trusted, validated registration flow before production.
export { registerUser, loginUser, logoutUser } from "./authSlice";
