import { collection, getDocs, query, where, doc, getDoc, addDoc, updateDoc, deleteDoc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

// Type definitions for micro-apps
export interface MicroAppConfig {
  id: string;
  name: string;
  subdomain_url: string;
  type: 'tutor' | 'simulator' | 'media' | 'content';
  status: 'active' | 'inactive';
  metadata: any;
}

export interface Tutor {
  id: string;
  name: string;
  subject: string;
  subdomain_url: string;
  description: string;
  model_provider: 'openai' | 'gemini' | 'anthropic';
  config_json: {
    system_prompt: string;
    few_shot_examples: Array<{input: string, output: string}>;
    temperature: number;
    max_tokens: number;
  };
  status: 'active' | 'inactive';
  created_at: Timestamp;
  updated_at: Timestamp;
  created_by: string;
}

export interface Simulator {
  id: string;
  name: string;
  topic: string;
  subdomain_url: string;
  metadata_json: {
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    tags: string[];
    thumbnail_url: string;
    estimated_duration: number;
    learning_objectives: string[];
  };
  status: 'active' | 'inactive';
  created_at: Timestamp;
  updated_at: Timestamp;
  created_by: string;
}

export interface Media {
  id: string;
  title: string;
  type: 'video' | 'audio' | 'document';
  file_url: string;
  thumbnail_url?: string;
  subject: string;
  tags: string[];
  duration?: number;
  file_size: number;
  status: 'active' | 'inactive';
  created_at: Timestamp;
  created_by: string;
}

export interface Content {
  id: string;
  title: string;
  type: 'notes' | 'flashcards' | 'pdf' | 'quiz';
  file_url?: string;
  content_json?: any;
  subject: string;
  tags: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  status: 'active' | 'inactive';
  created_at: Timestamp;
  created_by: string;
}

export class MicroAppRegistry {
  // Get all active tutors
  static async getTutors(): Promise<Tutor[]> {
    try {
      const tutorsRef = collection(db, 'tutors');
      const q = query(tutorsRef, where('status', '==', 'active'));
      const snapshot = await getDocs(q);
      
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Tutor));
    } catch (error) {
      console.error('Error fetching tutors:', error);
      return [];
    }
  }

  // Get all active simulators
  static async getSimulators(): Promise<Simulator[]> {
    try {
      const simulatorsRef = collection(db, 'simulators');
      const q = query(simulatorsRef, where('status', '==', 'active'));
      const snapshot = await getDocs(q);
      
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Simulator));
    } catch (error) {
      console.error('Error fetching simulators:', error);
      return [];
    }
  }

  // Get all active media
  static async getMedia(): Promise<Media[]> {
    try {
      const mediaRef = collection(db, 'media');
      const q = query(mediaRef, where('status', '==', 'active'));
      const snapshot = await getDocs(q);
      
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Media));
    } catch (error) {
      console.error('Error fetching media:', error);
      return [];
    }
  }

  // Get all active content
  static async getContent(): Promise<Content[]> {
    try {
      const contentRef = collection(db, 'content');
      const q = query(contentRef, where('status', '==', 'active'));
      const snapshot = await getDocs(q);
      
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Content));
    } catch (error) {
      console.error('Error fetching content:', error);
      return [];
    }
  }

  // Get specific micro-app by ID and type
  static async getMicroAppById(type: string, id: string): Promise<MicroAppConfig | null> {
    try {
      const docRef = doc(db, type, id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          name: data.name,
          subdomain_url: data.subdomain_url,
          type: type as 'tutor' | 'simulator' | 'media' | 'content',
          status: data.status,
          metadata: data
        };
      }
      return null;
    } catch (error) {
      console.error('Error fetching micro-app:', error);
      return null;
    }
  }

  // Get micro-apps by subject
  static async getMicroAppsBySubject(subject: string): Promise<MicroAppConfig[]> {
    try {
      const results: MicroAppConfig[] = [];
      
      // Get tutors by subject
      const tutorsRef = collection(db, 'tutors');
      const tutorsQuery = query(tutorsRef, where('subject', '==', subject), where('status', '==', 'active'));
      const tutorsSnapshot = await getDocs(tutorsQuery);
      
      tutorsSnapshot.docs.forEach(doc => {
        const data = doc.data();
        results.push({
          id: doc.id,
          name: data.name,
          subdomain_url: data.subdomain_url,
          type: 'tutor',
          status: data.status,
          metadata: data
        });
      });

      // Get simulators by subject
      const simulatorsRef = collection(db, 'simulators');
      const simulatorsQuery = query(simulatorsRef, where('topic', '==', subject), where('status', '==', 'active'));
      const simulatorsSnapshot = await getDocs(simulatorsQuery);
      
      simulatorsSnapshot.docs.forEach(doc => {
        const data = doc.data();
        results.push({
          id: doc.id,
          name: data.name,
          subdomain_url: data.subdomain_url,
          type: 'simulator',
          status: data.status,
          metadata: data
        });
      });

      return results;
    } catch (error) {
      console.error('Error fetching micro-apps by subject:', error);
      return [];
    }
  }
}
