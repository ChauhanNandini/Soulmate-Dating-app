
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  limit,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../firebase/config";

// Check existing verification request
export const myCheck = async (uid) => {
  if (!uid) {
    throw new Error("User ID is required.");
  }

  try {
    const q = query(
      collection(db, "verificationRequests"),
      where("uid", "==", uid),
      limit(1)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return null;
    }

    return snapshot.docs[0].data().status || "PENDING";
  } catch (error) {
    console.error("Verification check failed:", error);
    throw error;
  }
};

// Submit verification request
export const requestCheck = async (uid) => {
  if (!uid) {
    throw new Error("User ID is required.");
  }

  try {
    const existingStatus = await myCheck(uid);

    if (existingStatus === "PENDING") {
      throw new Error("Your verification request is already pending.");
    }

    if (existingStatus === "APPROVED") {
      throw new Error("Your account is already verified.");
    }

    const docRef = await addDoc(
      collection(db, "verificationRequests"),
      {
        uid,
        status: "PENDING",
        createdAt: serverTimestamp(),
      }
    );

    return docRef.id;
  } catch (error) {
    console.error("Verification request failed:", error);
    throw error;
  }
};
