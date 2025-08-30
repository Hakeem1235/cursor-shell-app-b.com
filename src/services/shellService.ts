import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy,
  onSnapshot,
  Timestamp
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { 
  LearningModule, 
  Topic, 
  Subtopic, 
  ContentItem, 
  Video, 
  Audio, 
  AITutor, 
  SimulatorItem, 
  ExamPrep 
} from './adminService';

// Shell App Service for fetching learning content
export const shellService = {
  // Learning Modules
  async getLearningModules(): Promise<LearningModule[]> {
    const q = query(
      collection(db, 'learning_modules'), 
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as LearningModule[];
  },

  // Topics by Module
  async getTopicsByModule(moduleId: string): Promise<Topic[]> {
    const q = query(
      collection(db, 'topics'), 
      where('module_id', '==', moduleId),
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Topic[];
  },

  // Subtopics by Topic
  async getSubtopicsByTopic(topicId: string): Promise<Subtopic[]> {
    const q = query(
      collection(db, 'subtopics'), 
      where('topic_id', '==', topicId),
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Subtopic[];
  },

  // Content by Subtopic
  async getContentBySubtopic(subtopicId: string): Promise<ContentItem | null> {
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

  // Videos by Subtopic
  async getVideosBySubtopic(subtopicId: string): Promise<Video[]> {
    const q = query(
      collection(db, 'videos'), 
      where('subtopic_id', '==', subtopicId),
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Video[];
  },

  // Audios by Subtopic
  async getAudiosBySubtopic(subtopicId: string): Promise<Audio[]> {
    const q = query(
      collection(db, 'audios'), 
      where('subtopic_id', '==', subtopicId),
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Audio[];
  },

  // AI Tutors
  async getAITutors(): Promise<AITutor[]> {
    const q = query(
      collection(db, 'ai_tutors'), 
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as AITutor[];
  },

  // Simulators
  async getSimulators(): Promise<SimulatorItem[]> {
    const q = query(
      collection(db, 'simulators'), 
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as SimulatorItem[];
  },

  // Exam Prep
  async getExamPrep(): Promise<ExamPrep[]> {
    const q = query(
      collection(db, 'exam_prep'), 
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as ExamPrep[];
  },

  // Get complete learning structure for a module
  async getCompleteModuleStructure(moduleId: string) {
    const module = await this.getLearningModuleById(moduleId);
    if (!module) return null;

    const topics = await this.getTopicsByModule(moduleId);
    const topicsWithSubtopics = await Promise.all(
      topics.map(async (topic) => {
        const subtopics = await this.getSubtopicsByTopic(topic.id!);
        const subtopicsWithContent = await Promise.all(
          subtopics.map(async (subtopic) => {
            const [content, videos, audios] = await Promise.all([
              this.getContentBySubtopic(subtopic.id!),
              this.getVideosBySubtopic(subtopic.id!),
              this.getAudiosBySubtopic(subtopic.id!)
            ]);
            return {
              ...subtopic,
              content,
              videos,
              audios
            };
          })
        );
        return {
          ...topic,
          subtopics: subtopicsWithContent
        };
      })
    );

    return {
      ...module,
      topics: topicsWithSubtopics
    };
  },

  // Get single learning module by ID
  async getLearningModuleById(moduleId: string): Promise<LearningModule | null> {
    const docRef = doc(db, 'learning_modules', moduleId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists() && docSnap.data().status === 'active') {
      return { id: docSnap.id, ...docSnap.data() } as LearningModule;
    }
    return null;
  },

  // Get single topic by ID
  async getTopicById(topicId: string): Promise<Topic | null> {
    const docRef = doc(db, 'topics', topicId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists() && docSnap.data().status === 'active') {
      return { id: docSnap.id, ...docSnap.data() } as Topic;
    }
    return null;
  },

  // Get single subtopic by ID
  async getSubtopicById(subtopicId: string): Promise<Subtopic | null> {
    const docRef = doc(db, 'subtopics', subtopicId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists() && docSnap.data().status === 'active') {
      return { id: docSnap.id, ...docSnap.data() } as Subtopic;
    }
    return null;
  }
};

// Real-time listeners for live updates
export const shellRealtimeService = {
  // Subscribe to learning modules changes
  subscribeToLearningModules(callback: (modules: LearningModule[]) => void) {
    const q = query(
      collection(db, 'learning_modules'), 
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    
    return onSnapshot(q, (querySnapshot) => {
      const modules = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as LearningModule[];
      callback(modules);
    });
  },

  // Subscribe to topics changes for a module
  subscribeToTopicsByModule(moduleId: string, callback: (topics: Topic[]) => void) {
    const q = query(
      collection(db, 'topics'), 
      where('module_id', '==', moduleId),
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    
    return onSnapshot(q, (querySnapshot) => {
      const topics = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Topic[];
      callback(topics);
    });
  },

  // Subscribe to subtopics changes for a topic
  subscribeToSubtopicsByTopic(topicId: string, callback: (subtopics: Subtopic[]) => void) {
    const q = query(
      collection(db, 'subtopics'), 
      where('topic_id', '==', topicId),
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    
    return onSnapshot(q, (querySnapshot) => {
      const subtopics = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Subtopic[];
      callback(subtopics);
    });
  },

  // Subscribe to content changes for a subtopic
  subscribeToContentBySubtopic(subtopicId: string, callback: (content: ContentItem | null) => void) {
    const q = query(
      collection(db, 'content'), 
      where('subtopic_id', '==', subtopicId)
    );
    
    return onSnapshot(q, (querySnapshot) => {
      if (!querySnapshot.empty) {
        const doc = querySnapshot.docs[0];
        const content = { id: doc.id, ...doc.data() } as ContentItem;
        callback(content);
      } else {
        callback(null);
      }
    });
  },

  // Subscribe to videos changes for a subtopic
  subscribeToVideosBySubtopic(subtopicId: string, callback: (videos: Video[]) => void) {
    const q = query(
      collection(db, 'videos'), 
      where('subtopic_id', '==', subtopicId),
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    
    return onSnapshot(q, (querySnapshot) => {
      const videos = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Video[];
      callback(videos);
    });
  },

  // Subscribe to audios changes for a subtopic
  subscribeToAudiosBySubtopic(subtopicId: string, callback: (audios: Audio[]) => void) {
    const q = query(
      collection(db, 'audios'), 
      where('subtopic_id', '==', subtopicId),
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    
    return onSnapshot(q, (querySnapshot) => {
      const audios = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Audio[];
      callback(audios);
    });
  },

  // Subscribe to AI tutors changes
  subscribeToAITutors(callback: (tutors: AITutor[]) => void) {
    const q = query(
      collection(db, 'ai_tutors'), 
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    
    return onSnapshot(q, (querySnapshot) => {
      const tutors = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as AITutor[];
      callback(tutors);
    });
  },

  // Subscribe to simulators changes
  subscribeToSimulators(callback: (simulators: SimulatorItem[]) => void) {
    const q = query(
      collection(db, 'simulators'), 
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    
    return onSnapshot(q, (querySnapshot) => {
      const simulators = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as SimulatorItem[];
      callback(simulators);
    });
  },

  // Subscribe to exam prep changes
  subscribeToExamPrep(callback: (examPrep: ExamPrep[]) => void) {
    const q = query(
      collection(db, 'exam_prep'), 
      where('status', '==', 'active'),
      orderBy('order', 'asc')
    );
    
    return onSnapshot(q, (querySnapshot) => {
      const examPrep = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as ExamPrep[];
      callback(examPrep);
    });
  }
};
