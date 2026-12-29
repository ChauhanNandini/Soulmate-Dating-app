
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

export async function getUserProfile(uid) {
  if (!uid) {
    throw new Error("User UID is missing.");
  }

  const profileRef = doc(db, "profiles", uid);
  const profileSnap = await getDoc(profileRef);

  return profileSnap.exists() ? profileSnap.data() : null;
}

export async function saveUserProfile(uid, profileData) {
  if (!uid) {
    throw new Error("Please login first.");
  }

  if (!db) {
    throw new Error("Firebase is not configured.");
  }

  const allowedFields = [
    "name",
    "age",
    "gender",
    "seeking",
    "city",
    "bio"
  ];

  const cleanProfile = Object.fromEntries(
    Object.entries(profileData).filter(([key]) =>
      allowedFields.includes(key)
    )
  );

  if (!Number.isInteger(cleanProfile.age) || cleanProfile.age < 18) {
    throw new Error("You must be at least 18 years old.");
  }

  await setDoc(
    doc(db, "profiles", uid),
    cleanProfile,
    { merge: true }
  );

  return cleanProfile;
}
