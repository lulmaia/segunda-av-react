import { collection, getDocs } from 'firebase/firestore';
import { db } from '../config/FirebaseConfig';

const COLLECTION_NAME = 'courses';

export const coursesService = {
  async getCourses() {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  }
};