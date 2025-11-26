import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../config/FirebaseConfig';

const COLLECTION_NAME = 'courses';

export const coursesService = {
  // Buscar todos os cursos
  async getCourses() {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  },

  // Adicionar novo curso
  async addCourse(course) {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), course);
    return docRef.id;
  },

  // Atualizar curso
  async updateCourse(id, course) {
    const courseRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(courseRef, course);
  },

  // Deletar curso
  async deleteCourse(id) {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
  },

  // Popular Firebase com dados iniciais
  async initializeFirebaseData() {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
    
    // Se já existem cursos, não faz nada
    if (querySnapshot.docs.length > 0) {
      return;
    }

    // Adiciona cursos iniciais
    const initialCourses = [
      {
        name: 'Sobrevivência Básica',
        description: 'Aprenda as habilidades essenciais para sobreviver no Wasteland'
      },
      {
        name: 'Tecnologia Vault-Tec',
        description: 'Domine os sistemas tecnológicos avançados do Vault'
      },
      {
        name: 'Combate e Defesa',
        description: 'Treinamento militar para proteção contra ameaças externas'
      },
      {
        name: 'Medicina de Campo',
        description: 'Primeiros socorros e tratamentos médicos básicos'
      }
    ];

    for (const course of initialCourses) {
      await addDoc(collection(db, COLLECTION_NAME), course);
    }
  }
};