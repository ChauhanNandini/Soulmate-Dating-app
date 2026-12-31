// TODO: Add admin-only operations backed by verified Firebase custom claims.

import {
  collection,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";

import { db } from "../../firebase/config";

// Load admin dashboard data
export const loadAdmin = async () => {
  try {
    const collections = [
      "profiles",
      "reports",
      "verificationRequests",
      "friendRequests",
    ];

    const result = {};

    for (const collectionName of collections) {
      const snapshot = await getDocs(
        collection(db, collectionName)
      );

      result[collectionName] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
    }

    return result;
  } catch (error) {
    console.error("Admin dashboard loading failed:", error);
    throw error;
  }
};
