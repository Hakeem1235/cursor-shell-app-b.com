import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD4eLRonTWjkVkrpnY03huAnaKn7IpLaSE",
  authDomain: "bcombuddyshelladmin-01.firebaseapp.com",
  projectId: "bcombuddyshelladmin-01",
  storageBucket: "bcombuddyshelladmin-01.firebasestorage.app",
  messagingSenderId: "444929101063",
  appId: "1:444929101063:web:d64529f8416e9b8a9c09a2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function setupSampleData() {
  try {
    console.log('Setting up sample data...');

    // Create a sample learning module
    const moduleRef = await addDoc(collection(db, 'learning_modules'), {
      title: 'AI Tools for B.Com',
      description: 'Learn how to use AI tools effectively in your B.Com studies and future career.',
      order: 1,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    console.log('Created learning module:', moduleRef.id);

    // Create topics for the module
    const topic1Ref = await addDoc(collection(db, 'topics'), {
      module_id: moduleRef.id,
      title: 'Introduction to AI in Business',
      description: 'Understanding the basics of AI and its applications in business.',
      order: 1,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    const topic2Ref = await addDoc(collection(db, 'topics'), {
      module_id: moduleRef.id,
      title: 'AI Tools for Financial Analysis',
      description: 'Learn to use AI tools for financial data analysis and reporting.',
      order: 2,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    console.log('Created topics:', topic1Ref.id, topic2Ref.id);

    // Create subtopics for topic 1
    const subtopic1Ref = await addDoc(collection(db, 'subtopics'), {
      topic_id: topic1Ref.id,
      title: 'What is Artificial Intelligence?',
      description: 'Basic concepts and definitions of AI.',
      order: 1,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    const subtopic2Ref = await addDoc(collection(db, 'subtopics'), {
      topic_id: topic1Ref.id,
      title: 'AI Applications in Business',
      description: 'Real-world applications of AI in various business domains.',
      order: 2,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    // Create subtopics for topic 2
    const subtopic3Ref = await addDoc(collection(db, 'subtopics'), {
      topic_id: topic2Ref.id,
      title: 'AI-Powered Financial Modeling',
      description: 'Using AI to create and analyze financial models.',
      order: 1,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    console.log('Created subtopics:', subtopic1Ref.id, subtopic2Ref.id, subtopic3Ref.id);

    // Create content for subtopic 1
    await addDoc(collection(db, 'content'), {
      subtopic_id: subtopic1Ref.id,
      text: `
        <h2>What is Artificial Intelligence?</h2>
        <p>Artificial Intelligence (AI) is a branch of computer science that aims to create intelligent machines that work and react like humans. Some of the activities computers with artificial intelligence are designed for include:</p>
        <ul>
          <li>Speech recognition</li>
          <li>Learning</li>
          <li>Planning</li>
          <li>Problem solving</li>
        </ul>
        <p>In the context of business, AI can be used to automate routine tasks, analyze large datasets, and provide insights that would be difficult for humans to discover on their own.</p>
      `,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      last_updated: serverTimestamp()
    });

    // Create content for subtopic 2
    await addDoc(collection(db, 'content'), {
      subtopic_id: subtopic2Ref.id,
      text: `
        <h2>AI Applications in Business</h2>
        <p>Artificial Intelligence has found numerous applications across various business domains:</p>
        <h3>1. Customer Service</h3>
        <p>Chatbots and virtual assistants can handle customer inquiries 24/7, providing instant responses and reducing wait times.</p>
        <h3>2. Marketing</h3>
        <p>AI can analyze customer behavior and preferences to create personalized marketing campaigns and recommendations.</p>
        <h3>3. Finance</h3>
        <p>AI is used for fraud detection, risk assessment, and automated trading in financial markets.</p>
        <h3>4. Operations</h3>
        <p>AI can optimize supply chains, predict maintenance needs, and improve operational efficiency.</p>
      `,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      last_updated: serverTimestamp()
    });

    // Create content for subtopic 3
    await addDoc(collection(db, 'content'), {
      subtopic_id: subtopic3Ref.id,
      text: `
        <h2>AI-Powered Financial Modeling</h2>
        <p>AI has revolutionized financial modeling by enabling more sophisticated analysis and predictions:</p>
        <h3>Key Benefits:</h3>
        <ul>
          <li><strong>Speed:</strong> AI can process vast amounts of financial data in seconds</li>
          <li><strong>Accuracy:</strong> Machine learning algorithms can identify patterns humans might miss</li>
          <li><strong>Scalability:</strong> AI models can handle multiple scenarios simultaneously</li>
          <li><strong>Real-time Analysis:</strong> Continuous monitoring and updating of financial models</li>
        </ul>
        <h3>Common Applications:</h3>
        <ul>
          <li>Credit risk assessment</li>
          <li>Portfolio optimization</li>
          <li>Market trend analysis</li>
          <li>Fraud detection</li>
        </ul>
      `,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      last_updated: serverTimestamp()
    });

    // Add some sample videos
    await addDoc(collection(db, 'videos'), {
      subtopic_id: subtopic1Ref.id,
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      title: 'Introduction to AI Concepts',
      description: 'A comprehensive overview of artificial intelligence fundamentals.',
      order: 1,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    await addDoc(collection(db, 'videos'), {
      subtopic_id: subtopic2Ref.id,
      url: 'https://www.youtube.com/watch?v=aircAruvnKk',
      title: 'AI in Business: Real Examples',
      description: 'Real-world examples of AI applications in business.',
      order: 1,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    // Add some sample audios
    await addDoc(collection(db, 'audios'), {
      subtopic_id: subtopic1Ref.id,
      url: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav',
      title: 'AI Basics Audio Guide',
      description: 'Audio explanation of AI fundamentals.',
      order: 1,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    // Create sample AI tutors
    await addDoc(collection(db, 'ai_tutors'), {
      name: 'Financial Accounting Tutor',
      description: 'AI tutor specialized in financial accounting concepts and practices.',
      url: 'https://financial-accounting-tutor.example.com',
      order: 1,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    await addDoc(collection(db, 'ai_tutors'), {
      name: 'Business Economics Tutor',
      description: 'AI tutor for business economics and market analysis.',
      url: 'https://business-economics-tutor.example.com',
      order: 2,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    // Create sample simulators
    await addDoc(collection(db, 'simulators'), {
      name: 'Tally Simulator',
      description: 'Practice accounting with our Tally ERP simulator.',
      url: 'https://tally-simulator.example.com',
      order: 1,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    await addDoc(collection(db, 'simulators'), {
      name: 'Banking Simulator',
      description: 'Learn banking operations with our interactive simulator.',
      url: 'https://banking-simulator.example.com',
      order: 2,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    // Create sample exam prep
    await addDoc(collection(db, 'exam_prep'), {
      name: 'B.Com Final Year Exam Prep',
      description: 'Comprehensive exam preparation for B.Com final year students.',
      url: 'https://exam-prep.example.com',
      order: 1,
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });

    console.log('Sample data setup completed successfully!');
    console.log('Module ID:', moduleRef.id);
    console.log('Topic IDs:', topic1Ref.id, topic2Ref.id);
    console.log('Subtopic IDs:', subtopic1Ref.id, subtopic2Ref.id, subtopic3Ref.id);

  } catch (error) {
    console.error('Error setting up sample data:', error);
  }
}

// Run the setup
setupSampleData();
