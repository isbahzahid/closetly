import { useState, useEffect } from 'react';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase';
import { uploadToCloudinary } from '../api/cloudinary';

export const CATEGORIES = ['Tops', 'Bottoms', 'Dresses', 'Shoes', 'Accessories'];
export const SEASONS = ['Summer', 'Winter', 'All Season'];
export const OCCASIONS = ['Casual', 'Formal', 'Party'];

export const useCloset = (userId) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const q = query(
      collection(db, 'users', userId, 'closetItems'),
      orderBy('createdAt', 'desc')
    );

    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setItems(data);
      setLoading(false);
    });

    return unsub;
  }, [userId]);

  const addItem = async ({ file, category, color, season, occasion, name }) => {
    let imageUrl = '';
    let imagePublicId = '';

    if (file) {
      const uploaded = await uploadToCloudinary(file);
      imageUrl = uploaded.url;
      imagePublicId = uploaded.publicId;
    }

    await addDoc(collection(db, 'users', userId, 'closetItems'), {
      name: name?.trim() || '',
      category,
      color,
      season,
      occasion,
      imageUrl,
      imagePublicId,
      createdAt: serverTimestamp(),
    });
  };

  const deleteItem = async (item) => {
    await deleteDoc(doc(db, 'users', userId, 'closetItems', item.id));
    // Note: deleting the image from Cloudinary requires a signed request
    // (typically done via a backend or Cloudinary's admin API), so the
    // image file remains in your Cloudinary account. This is fine on the
    // free tier (25GB) but can be cleaned up manually if needed.
  };

  const updateItem = async (id, updates) => {
    await updateDoc(doc(db, 'users', userId, 'closetItems', id), updates);
  };

  return { items, loading, addItem, deleteItem, updateItem };
};
