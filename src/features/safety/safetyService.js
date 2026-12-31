
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config";

export const submitReport = async (reportData) => {
  try {
    if (!reportData) {
      throw new Error("Report information is required.");
    }

    const reportRef = await addDoc(collection(db, "reports"), {
      ...reportData,
      createdAt: serverTimestamp(),
      status: "pending",
    });

    return reportRef.id;
  } catch (error) {
    console.error("Report submission failed:", error);
    throw error;
  }
};
