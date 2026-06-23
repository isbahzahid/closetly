import { useState, useEffect } from 'react';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase';

export const useOutfits = (userId) => {
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const q = query(
      collection(db, 'users', userId, 'outfits'),
      orderBy('createdAt', 'desc')
    );

    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setOutfits(data);
      setLoading(false);
    });

    return unsub;
  }, [userId]);

  const saveOutfit = async ({ name, itemIds }) => {
    await addDoc(collection(db, 'users', userId, 'outfits'), {
      name: name?.trim() || 'Untitled Outfit',
      itemIds,
      createdAt: serverTimestamp(),
    });
  };

  const deleteOutfit = async (id) => {
    await deleteDoc(doc(db, 'users', userId, 'outfits', id));
  };

  return { outfits, loading, saveOutfit, deleteOutfit };
};
