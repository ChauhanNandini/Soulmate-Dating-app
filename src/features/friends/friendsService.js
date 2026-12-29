import { collection, doc, getDocs, query, serverTimestamp, setDoc, updateDoc, where } from "firebase/firestore";
import { db } from "../../firebase/config";

const list = async (name, ...c) => (await getDocs(query(collection(db, name), ...c))).docs.map((d) => ({ id: d.id, ...d.data() }));

export async function loadFriends(uid) {
  const [profiles, sent, received] = await Promise.all([list("profiles"), list("friendRequests", where("fromUid", "==", uid)), list("friendRequests", where("toUid", "==", uid))]);
  return { profiles: profiles.filter((p) => p.id !== uid), requests: [...sent, ...received].map(({ id, fromUid, toUid, status }) => ({ id, fromUid, toUid, status })) };
}
export const sendRequest = (fromUid, toUid) => setDoc(doc(db, "friendRequests", `${fromUid}_${toUid}`), { fromUid, toUid, status: "PENDING", createdAt: serverTimestamp() });
export async function setRequest(request, status) {
  await updateDoc(doc(db, "friendRequests", request.id), { status });
  if (status === "ACCEPTED") {
    const users = [request.fromUid, request.toUid].sort();
    // Refused if these two already have a chat from a dating match.
    await setDoc(doc(db, "matches", users.join("_")), { users }).catch(() => {});
  }
}
