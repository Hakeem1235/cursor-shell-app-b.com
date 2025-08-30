import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, query, where, orderBy } from 'firebase/firestore';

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

async function testConnectivity() {
  console.log('🔍 Starting Comprehensive Connectivity Test...\n');
  
  const testResults = {
    firebaseConnection: false,
    collections: {},
    dataIntegrity: {},
    realTimeCapability: false,
    adminPanelAccess: false,
    shellAppAccess: false
  };

  try {
    // Test 1: Firebase Connection
    console.log('1️⃣ Testing Firebase Connection...');
    const testQuery = query(collection(db, 'learning_modules'));
    await getDocs(testQuery);
    testResults.firebaseConnection = true;
    console.log('✅ Firebase connection successful\n');

    // Test 2: Check Collections
    console.log('2️⃣ Testing Collection Access...');
    const collections = [
      'learning_modules',
      'topics', 
      'subtopics',
      'content',
      'videos',
      'audios',
      'ai_tutors',
      'simulators',
      'exam_prep'
    ];

    for (const collectionName of collections) {
      try {
        const q = query(collection(db, collectionName));
        const snapshot = await getDocs(q);
        testResults.collections[collectionName] = {
          accessible: true,
          count: snapshot.size,
          documents: snapshot.docs.map(doc => ({
            id: doc.id,
            data: doc.data()
          }))
        };
        console.log(`✅ ${collectionName}: ${snapshot.size} documents`);
      } catch (error) {
        testResults.collections[collectionName] = {
          accessible: false,
          error: error.message
        };
        console.log(`❌ ${collectionName}: ${error.message}`);
      }
    }
    console.log('');

    // Test 3: Data Integrity Check
    console.log('3️⃣ Testing Data Integrity...');
    const learningModules = testResults.collections['learning_modules'];
    if (learningModules.accessible && learningModules.count > 0) {
      console.log('✅ Learning modules found');
      
      // Check if modules have proper structure
      for (const doc of learningModules.documents) {
        const data = doc.data;
        const requiredFields = ['title', 'description', 'order', 'status'];
        const missingFields = requiredFields.filter(field => !data[field]);
        
        if (missingFields.length === 0) {
          console.log(`✅ Module "${data.title}" has valid structure`);
        } else {
          console.log(`⚠️ Module "${data.title}" missing fields: ${missingFields.join(', ')}`);
        }
      }
    } else {
      console.log('⚠️ No learning modules found - this is expected for empty database');
    }
    console.log('');

    // Test 4: Hierarchical Structure Test
    console.log('4️⃣ Testing Hierarchical Structure...');
    if (testResults.collections['topics'].accessible) {
      const topics = testResults.collections['topics'].documents;
      console.log(`Found ${topics.length} topics`);
      
      for (const topic of topics) {
        const topicData = topic.data;
        console.log(`📚 Topic: ${topicData.title} (Module ID: ${topicData.module_id})`);
        
        // Check for subtopics
        const subtopics = testResults.collections['subtopics'].documents.filter(
          sub => sub.data.topic_id === topic.id
        );
        console.log(`   └─ ${subtopics.length} subtopics`);
        
        for (const subtopic of subtopics) {
          const subtopicData = subtopic.data;
          console.log(`      └─ ${subtopicData.title}`);
          
          // Check for content
          const content = testResults.collections['content'].documents.filter(
            c => c.data.subtopic_id === subtopic.id
          );
          console.log(`         └─ ${content.length} content items`);
          
          // Check for videos
          const videos = testResults.collections['videos'].documents.filter(
            v => v.data.subtopic_id === subtopic.id
          );
          console.log(`         └─ ${videos.length} videos`);
          
          // Check for audios
          const audios = testResults.collections['audios'].documents.filter(
            a => a.data.subtopic_id === subtopic.id
          );
          console.log(`         └─ ${audios.length} audios`);
        }
      }
    }
    console.log('');

    // Test 5: External Resources Test
    console.log('5️⃣ Testing External Resources...');
    const aiTutors = testResults.collections['ai_tutors'];
    const simulators = testResults.collections['simulators'];
    const examPrep = testResults.collections['exam_prep'];
    
    console.log(`AI Tutors: ${aiTutors.accessible ? aiTutors.count : 'Not accessible'}`);
    console.log(`Simulators: ${simulators.accessible ? simulators.count : 'Not accessible'}`);
    console.log(`Exam Prep: ${examPrep.accessible ? examPrep.count : 'Not accessible'}`);
    console.log('');

    // Test 6: API Service Test Simulation
    console.log('6️⃣ Testing Service Layer Compatibility...');
    
    // Simulate shellService.getLearningModules()
    try {
      const q = query(
        collection(db, 'learning_modules'),
        where('status', '==', 'active'),
        orderBy('order', 'asc')
      );
      const snapshot = await getDocs(q);
      console.log(`✅ shellService.getLearningModules() compatible: ${snapshot.size} active modules`);
    } catch (error) {
      console.log(`❌ shellService.getLearningModules() error: ${error.message}`);
    }
    
    // Simulate shellService.getAITutors()
    try {
      const q = query(
        collection(db, 'ai_tutors'),
        where('status', '==', 'active'),
        orderBy('order', 'asc')
      );
      const snapshot = await getDocs(q);
      console.log(`✅ shellService.getAITutors() compatible: ${snapshot.size} active tutors`);
    } catch (error) {
      console.log(`❌ shellService.getAITutors() error: ${error.message}`);
    }
    console.log('');

    // Generate Test Report
    console.log('📊 COMPREHENSIVE TEST REPORT');
    console.log('=' .repeat(50));
    
    const totalCollections = Object.keys(testResults.collections).length;
    const accessibleCollections = Object.values(testResults.collections).filter(c => c.accessible).length;
    const totalDocuments = Object.values(testResults.collections).reduce((sum, c) => sum + (c.count || 0), 0);
    
    console.log(`Firebase Connection: ${testResults.firebaseConnection ? '✅ SUCCESS' : '❌ FAILED'}`);
    console.log(`Collections Accessible: ${accessibleCollections}/${totalCollections}`);
    console.log(`Total Documents: ${totalDocuments}`);
    console.log(`Data Integrity: ${totalDocuments > 0 ? '✅ VALID' : '⚠️ EMPTY DATABASE'}`);
    
    console.log('\n📋 DETAILED BREAKDOWN:');
    Object.entries(testResults.collections).forEach(([name, data]) => {
      const status = data.accessible ? '✅' : '❌';
      const count = data.count || 0;
      console.log(`${status} ${name}: ${count} documents`);
    });
    
    console.log('\n🎯 RECOMMENDATIONS:');
    if (totalDocuments === 0) {
      console.log('1. Database is empty - need to populate with sample data');
      console.log('2. Consider running setup script with proper authentication');
      console.log('3. Verify Firebase security rules allow read access');
    } else {
      console.log('1. Database has content - ready for testing');
      console.log('2. Verify real-time listeners work in application');
      console.log('3. Test admin panel CRUD operations');
    }
    
    console.log('\n🔧 NEXT STEPS:');
    console.log('1. Start the development server: npm run dev');
    console.log('2. Navigate to http://localhost:5174');
    console.log('3. Test Admin Panel at /admin');
    console.log('4. Test Shell App at /dashboard');
    console.log('5. Verify real-time updates between panels');

  } catch (error) {
    console.error('❌ Test failed with error:', error);
    testResults.firebaseConnection = false;
  }
  
  return testResults;
}

// Run the test
testConnectivity().then(results => {
  console.log('\n🏁 Test completed!');
  process.exit(0);
}).catch(error => {
  console.error('💥 Test crashed:', error);
  process.exit(1);
});
