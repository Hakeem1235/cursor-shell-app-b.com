import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy,
  Timestamp,
  serverTimestamp 
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from '@/lib/firebase';

// Types
export interface Tutor {
  id?: string;
  name: string;
  subject: string;
  description: string;
  status: 'active' | 'inactive' | 'draft';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  topics: string[];
  instructions: string;
  modelConfig: string;
  externalUrl?: string; // URL to external AI tutor app
  isExternal?: boolean; // Whether this is an external tutor
  thumbnailUrl?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

export interface Simulator {
  id?: string;
  name: string;
  type: string;
  description: string;
  status: 'active' | 'inactive' | 'draft';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  topics: string[];
  config: any;
  url?: string;
  externalUrl?: string; // URL to external simulator app
  isExternal?: boolean; // Whether this is an external simulator
  thumbnailUrl?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

export interface Media {
  id?: string;
  name: string;
  type: 'video' | 'audio' | 'document' | 'image' | 'youtube' | 'audio_link';
  description: string;
  status: 'active' | 'inactive' | 'draft';
  subject: string;
  topics: string[];
  url: string;
  fileSize?: number;
  duration?: number;
  thumbnailUrl?: string;
  isExternal?: boolean; // For YouTube and external audio links
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

export interface Content {
  id?: string;
  title: string;
  type: 'article' | 'lesson' | 'quiz' | 'assignment';
  description: string;
  status: 'active' | 'inactive' | 'draft';
  subject: string;
  topics: string[];
  content: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  linkedMedia?: string[]; // Array of media IDs
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

// New Hierarchical Learning Structure Types
export interface LearningModule {
  id?: string;
  title: string;
  description: string;
  order: number;
  status: 'active' | 'inactive' | 'draft';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

export interface Topic {
  id?: string;
  module_id: string;
  title: string;
  description?: string;
  order: number;
  status: 'active' | 'inactive' | 'draft';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

export interface Subtopic {
  id?: string;
  topic_id: string;
  title: string;
  description?: string;
  order: number;
  status: 'active' | 'inactive' | 'draft';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

export interface ContentItem {
  id?: string;
  subtopic_id: string;
  text: string;
  last_updated?: Timestamp;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

export interface Video {
  id?: string;
  subtopic_id: string;
  url: string;
  title?: string;
  description?: string;
  order: number;
  status: 'active' | 'inactive' | 'draft';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

export interface Audio {
  id?: string;
  subtopic_id: string;
  url: string;
  title?: string;
  description?: string;
  order: number;
  status: 'active' | 'inactive' | 'draft';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

export interface AITutor {
  id?: string;
  name: string;
  description: string;
  url: string;
  order: number;
  status: 'active' | 'inactive' | 'draft';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

export interface SimulatorItem {
  id?: string;
  name: string;
  description: string;
  url: string;
  order: number;
  status: 'active' | 'inactive' | 'draft';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

export interface ExamPrep {
  id?: string;
  name: string;
  description: string;
  url: string;
  order: number;
  status: 'active' | 'inactive' | 'draft';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
  createdBy?: string;
}

// Tutor Services
export const tutorService = {
  async getAll(): Promise<Tutor[]> {
    const q = query(collection(db, 'tutors'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Tutor[];
  },

  async getById(id: string): Promise<Tutor | null> {
    const docRef = doc(db, 'tutors', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Tutor;
    }
    return null;
  },

  async create(tutor: Omit<Tutor, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'tutors'), {
      ...tutor,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, tutor: Partial<Tutor>): Promise<void> {
    const docRef = doc(db, 'tutors', id);
    await updateDoc(docRef, {
      ...tutor,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'tutors', id);
    await deleteDoc(docRef);
  },

  async getByStatus(status: string): Promise<Tutor[]> {
    const q = query(
      collection(db, 'tutors'), 
      where('status', '==', status),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Tutor[];
  }
};

// Simulator Services
export const simulatorService = {
  async getAll(): Promise<Simulator[]> {
    const q = query(collection(db, 'simulators'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Simulator[];
  },

  async getById(id: string): Promise<Simulator | null> {
    const docRef = doc(db, 'simulators', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Simulator;
    }
    return null;
  },

  async create(simulator: Omit<Simulator, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'simulators'), {
      ...simulator,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, simulator: Partial<Simulator>): Promise<void> {
    const docRef = doc(db, 'simulators', id);
    await updateDoc(docRef, {
      ...simulator,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'simulators', id);
    await deleteDoc(docRef);
  }
};

// Media Services
export const mediaService = {
  async getAll(): Promise<Media[]> {
    const q = query(collection(db, 'media'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Media[];
  },

  async getById(id: string): Promise<Media | null> {
    const docRef = doc(db, 'media', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Media;
    }
    return null;
  },

  async uploadFile(file: File, path: string): Promise<string> {
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    return await getDownloadURL(snapshot.ref);
  },

  async create(media: Omit<Media, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'media'), {
      ...media,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, media: Partial<Media>): Promise<void> {
    const docRef = doc(db, 'media', id);
    await updateDoc(docRef, {
      ...media,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string, url?: string): Promise<void> {
    const docRef = doc(db, 'media', id);
    await deleteDoc(docRef);
    
    // Delete file from storage if URL is provided
    if (url) {
      try {
        const storageRef = ref(storage, url);
        await deleteObject(storageRef);
      } catch (error) {
        console.error('Error deleting file from storage:', error);
      }
    }
  }
};

// Content Services
export const contentService = {
  async getAll(): Promise<Content[]> {
    const q = query(collection(db, 'content'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Content[];
  },

  async getById(id: string): Promise<Content | null> {
    const docRef = doc(db, 'content', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Content;
    }
    return null;
  },

  async create(content: Omit<Content, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'content'), {
      ...content,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, content: Partial<Content>): Promise<void> {
    const docRef = doc(db, 'content', id);
    await updateDoc(docRef, {
      ...content,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'content', id);
    await deleteDoc(docRef);
  }
};

// New Hierarchical Learning Services

// Learning Module Services
export const learningModuleService = {
  async getAll(): Promise<LearningModule[]> {
    const q = query(collection(db, 'learning_modules'), orderBy('order', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as LearningModule[];
  },

  async getById(id: string): Promise<LearningModule | null> {
    const docRef = doc(db, 'learning_modules', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as LearningModule;
    }
    return null;
  },

  async create(module: Omit<LearningModule, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'learning_modules'), {
      ...module,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, module: Partial<LearningModule>): Promise<void> {
    const docRef = doc(db, 'learning_modules', id);
    await updateDoc(docRef, {
      ...module,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'learning_modules', id);
    await deleteDoc(docRef);
  }
};

// Topic Services
export const topicService = {
  async getAll(): Promise<Topic[]> {
    const q = query(collection(db, 'topics'), orderBy('order', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Topic[];
  },

  async getByModuleId(moduleId: string): Promise<Topic[]> {
    const q = query(
      collection(db, 'topics'), 
      where('module_id', '==', moduleId),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Topic[];
  },

  async getById(id: string): Promise<Topic | null> {
    const docRef = doc(db, 'topics', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Topic;
    }
    return null;
  },

  async create(topic: Omit<Topic, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'topics'), {
      ...topic,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, topic: Partial<Topic>): Promise<void> {
    const docRef = doc(db, 'topics', id);
    await updateDoc(docRef, {
      ...topic,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'topics', id);
    await deleteDoc(docRef);
  }
};

// Subtopic Services
export const subtopicService = {
  async getAll(): Promise<Subtopic[]> {
    const q = query(collection(db, 'subtopics'), orderBy('order', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Subtopic[];
  },

  async getByTopicId(topicId: string): Promise<Subtopic[]> {
    const q = query(
      collection(db, 'subtopics'), 
      where('topic_id', '==', topicId),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Subtopic[];
  },

  async getById(id: string): Promise<Subtopic | null> {
    const docRef = doc(db, 'subtopics', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Subtopic;
    }
    return null;
  },

  async create(subtopic: Omit<Subtopic, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'subtopics'), {
      ...subtopic,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, subtopic: Partial<Subtopic>): Promise<void> {
    const docRef = doc(db, 'subtopics', id);
    await updateDoc(docRef, {
      ...subtopic,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'subtopics', id);
    await deleteDoc(docRef);
  }
};

// Content Item Services
export const contentItemService = {
  async getBySubtopicId(subtopicId: string): Promise<ContentItem | null> {
    const q = query(
      collection(db, 'content'), 
      where('subtopic_id', '==', subtopicId)
    );
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      return { id: doc.id, ...doc.data() } as ContentItem;
    }
    return null;
  },

  async create(content: Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'content'), {
      ...content,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, content: Partial<ContentItem>): Promise<void> {
    const docRef = doc(db, 'content', id);
    await updateDoc(docRef, {
      ...content,
      updatedAt: serverTimestamp(),
      last_updated: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'content', id);
    await deleteDoc(docRef);
  }
};

// Video Services
export const videoService = {
  async getBySubtopicId(subtopicId: string): Promise<Video[]> {
    const q = query(
      collection(db, 'videos'), 
      where('subtopic_id', '==', subtopicId),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Video[];
  },

  async create(video: Omit<Video, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'videos'), {
      ...video,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, video: Partial<Video>): Promise<void> {
    const docRef = doc(db, 'videos', id);
    await updateDoc(docRef, {
      ...video,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'videos', id);
    await deleteDoc(docRef);
  }
};

// Audio Services
export const audioService = {
  async getBySubtopicId(subtopicId: string): Promise<Audio[]> {
    const q = query(
      collection(db, 'audios'), 
      where('subtopic_id', '==', subtopicId),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Audio[];
  },

  async create(audio: Omit<Audio, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'audios'), {
      ...audio,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, audio: Partial<Audio>): Promise<void> {
    const docRef = doc(db, 'audios', id);
    await updateDoc(docRef, {
      ...audio,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'audios', id);
    await deleteDoc(docRef);
  }
};

// AI Tutor Services (New Structure)
export const aiTutorService = {
  async getAll(): Promise<AITutor[]> {
    const q = query(collection(db, 'ai_tutors'), orderBy('order', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as AITutor[];
  },

  async getById(id: string): Promise<AITutor | null> {
    const docRef = doc(db, 'ai_tutors', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as AITutor;
    }
    return null;
  },

  async create(tutor: Omit<AITutor, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'ai_tutors'), {
      ...tutor,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, tutor: Partial<AITutor>): Promise<void> {
    const docRef = doc(db, 'ai_tutors', id);
    await updateDoc(docRef, {
      ...tutor,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'ai_tutors', id);
    await deleteDoc(docRef);
  }
};

// Simulator Item Services (New Structure)
export const simulatorItemService = {
  async getAll(): Promise<SimulatorItem[]> {
    const q = query(collection(db, 'simulators'), orderBy('order', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as SimulatorItem[];
  },

  async getById(id: string): Promise<SimulatorItem | null> {
    const docRef = doc(db, 'simulators', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as SimulatorItem;
    }
    return null;
  },

  async create(simulator: Omit<SimulatorItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'simulators'), {
      ...simulator,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, simulator: Partial<SimulatorItem>): Promise<void> {
    const docRef = doc(db, 'simulators', id);
    await updateDoc(docRef, {
      ...simulator,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'simulators', id);
    await deleteDoc(docRef);
  }
};

// Exam Prep Services
export const examPrepService = {
  async getAll(): Promise<ExamPrep[]> {
    const q = query(collection(db, 'exam_prep'), orderBy('order', 'asc'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as ExamPrep[];
  },

  async getById(id: string): Promise<ExamPrep | null> {
    const docRef = doc(db, 'exam_prep', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as ExamPrep;
    }
    return null;
  },

  async create(examPrep: Omit<ExamPrep, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'exam_prep'), {
      ...examPrep,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return docRef.id;
  },

  async update(id: string, examPrep: Partial<ExamPrep>): Promise<void> {
    const docRef = doc(db, 'exam_prep', id);
    await updateDoc(docRef, {
      ...examPrep,
      updatedAt: serverTimestamp()
    });
  },

  async delete(id: string): Promise<void> {
    const docRef = doc(db, 'exam_prep', id);
    await deleteDoc(docRef);
  }
};

// Analytics Services
export const analyticsService = {
  async getDashboardStats() {
    const [tutors, simulators, media, content, learningModules] = await Promise.all([
      getDocs(collection(db, 'tutors')),
      getDocs(collection(db, 'simulators')),
      getDocs(collection(db, 'media')),
      getDocs(collection(db, 'content')),
      getDocs(collection(db, 'learningModules'))
    ]);

    return {
      tutors: tutors.size,
      simulators: simulators.size,
      media: media.size,
      content: content.size,
      learningModules: learningModules.size,
      activeUsers: 156, // Mock data for now
      totalSessions: 1247 // Mock data for now
    };
  },

  async getRecentActivity() {
    // This would typically query a separate activity collection
    // For now, returning mock data
    return [
      {
        id: '1',
        type: 'tutor_created',
        message: 'New tutor "Financial Accounting" added',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        userId: 'admin123'
      },
      {
        id: '2',
        type: 'simulator_updated',
        message: 'Simulator "Trading Practice" updated',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        userId: 'admin123'
      },
      {
        id: '3',
        type: 'media_uploaded',
        message: 'New video uploaded to Media',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
        userId: 'admin123'
      }
    ];
  }
};
