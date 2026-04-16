import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  Timestamp,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { Project, BlogPost } from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: any;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Projects
export const getProjects = async (): Promise<Project[]> => {
  const path = 'projects';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
};

// Blog Posts
export const getBlogPosts = async (onlyPublished = true): Promise<BlogPost[]> => {
  const path = 'blog_posts';
  try {
    let q = query(collection(db, path), orderBy('createdAt', 'desc'));
    if (onlyPublished) {
      q = query(q, where('published', '==', true));
    }
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
};

// Inquiries
export const submitInquiry = async (data: { name: string; email: string; subject: string; message: string }) => {
  const path = 'inquiries';
  try {
    await addDoc(collection(db, path), {
      ...data,
      createdAt: Date.now()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
};

// Admin Auth Check
export const checkIsAdmin = async (uid: string): Promise<boolean> => {
  if (!uid) return false;
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists() && userDoc.data().role === 'admin') return true;
    
    // Fallback for default admin
    if (auth.currentUser?.email === 'michael72qadeer@gmail.com') return true;
    
    return false;
  } catch (error) {
    return auth.currentUser?.email === 'michael72qadeer@gmail.com';
  }
};
