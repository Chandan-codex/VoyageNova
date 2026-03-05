import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  where,
  deleteDoc,
} from "firebase/firestore";
import { db, firebaseEnabled } from "../config/firebaseConfig";

const tripsCollection = db && firebaseEnabled ? collection(db, "trips") : null;

export async function createTrip({
  userId,
  destination,
  days,
  budget,
  style,
  interests,
  itinerary,
}) {
  if (!firebaseEnabled || !db || !tripsCollection) {
    throw new Error("Trip storage is not configured. Please add Firebase keys.");
  }

  const docRef = await addDoc(tripsCollection, {
    userId,
    destination,
    days,
    budget,
    style,
    interests: interests || [],
    itinerary,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
}

export async function getTripById(tripId) {
  if (!firebaseEnabled || !db) return null;

  const ref = doc(db, "trips", tripId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function getTripsForUser(userId) {
  if (!firebaseEnabled || !db || !tripsCollection) return [];

  const q = query(
    tripsCollection,
    where("userId", "==", userId),
    orderBy("createdAt", "desc"),
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function deleteTrip(tripId) {
  if (!firebaseEnabled || !db) return;

  const ref = doc(db, "trips", tripId);
  await deleteDoc(ref);
}

